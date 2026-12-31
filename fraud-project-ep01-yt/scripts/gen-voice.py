"""Narration + scene timeline for "Types of Data Explained in 2 Minutes".

Usage (venv with kokoro-onnx soundfile faster-whisper):
    python scripts/gen-voice.py --model <dir with model.onnx + voices.npz> --whisper <faster-whisper model dir>

Each scene lasts: lead-in + narration + hold. Every segment is synthesized on its own so natural pauses
(and the 5-second quiz countdown) sit exactly where the script puts them.

Writes public/vo/<scene>.wav and src/timeline.json with, per scene:
  vo.words     Whisper word timings (used to sync visuals to spoken words)
  vo.segments  sentence start/end + caption text
  vo.captions  subtitle pages (2-5 words) whose words carry their own timings, aligned to the script text
"""
import argparse
import difflib
import json
import pathlib
import re

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = pathlib.Path(__file__).resolve().parent.parent


def trim(audio, sr, thresh=0.01, pad=0.04):
    idx = np.where(np.abs(audio) > thresh)[0]
    if len(idx) == 0:
        return audio
    return audio[max(0, idx[0] - int(pad * sr)): min(len(audio), idx[-1] + int(pad * sr))]


NUM = {"0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine"}


def norm(w):
    w = w.lower().replace("’", "'")
    w = re.sub(r"[^a-z0-9']", "", w)
    return NUM.get(w, w)


def align(tokens, words, s, e):
    """Give every caption token a (start, end) using matching Whisper words; interpolate the rest."""
    a = [norm(t) for t in tokens]
    b = [norm(w["w"]) for w in words]
    times = [None] * len(tokens)
    for blk in difflib.SequenceMatcher(a=a, b=b, autojunk=False).get_matching_blocks():
        for k in range(blk.size):
            times[blk.a + k] = (words[blk.b + k]["s"], words[blk.b + k]["e"])
    i = 0
    while i < len(tokens):
        if times[i] is not None:
            i += 1
            continue
        j = i
        while j < len(tokens) and times[j] is None:
            j += 1
        t0 = times[i - 1][1] if i > 0 else s
        t1 = times[j][0] if j < len(tokens) else e
        t1 = max(t1, t0 + 0.12 * (j - i))
        weights = [max(2, len(tokens[k])) for k in range(i, j)]
        tot = sum(weights)
        acc = t0
        for k, wt in zip(range(i, j), weights):
            d = (t1 - t0) * wt / tot
            times[k] = (round(acc, 3), round(acc + d, 3))
            acc += d
        i = j
    return times


WEAK = {"a", "an", "the", "in", "into", "of", "to", "is", "and", "or", "for", "from", "with", "your", "can't"}


def pages(tokens, times, seg_end, max_chars=46):
    """Subtitle pages chosen by dynamic programming: one line each, sentence ends always break,
    breaks prefer punctuation, lines stay near max_chars, and single orphan words are penalised."""
    m = len(tokens)
    INF = float("inf")
    dp = [0.0] + [INF] * m
    back = [0] * (m + 1)
    for j in range(1, m + 1):
        for i in range(j - 1, -1, -1):
            chunk = tokens[i:j]
            if any(t[-1] in ".!?…" and t not in ("Mr.", "A.M.") for t in chunk[:-1]):
                break  # never run a page across a sentence end
            L = len(" ".join(chunk))
            if L > max_chars + 8 and len(chunk) > 1:
                break
            cost = 12 + max(0, L - max_chars) * 6
            if j < m:
                last = chunk[-1]
                cost += 0 if last[-1] in ":;" else 1.5 if last[-1] == "," else 5
                if last.lower() in WEAK:
                    cost += 6  # never end a line on "a", "the", "into"...
            if len(chunk) == 1 and m > 1:
                cost += 14  # orphan word
            num = lambda t: t.strip(",.!?:;").replace(".", "").isdigit()
            if j < m and num(chunk[-1]) and (num(tokens[j]) or tokens[j] == "and"):
                cost += 12  # keep a list of numbers on one line
            if dp[i] + cost < dp[j]:
                dp[j] = dp[i] + cost
                back[j] = i
    out, j = [], m
    while j > 0:
        out.append(list(range(back[j], j)))
        j = back[j]
    out.reverse()
    res = []
    for p_i, p in enumerate(out):
        start = times[p[0]][0]
        end = times[out[p_i + 1][0]][0] if p_i + 1 < len(out) else seg_end + 0.2
        res.append({"s": round(start, 3), "e": round(end, 3),
                    "words": [{"w": tokens[x], "s": times[x][0], "e": times[x][1]} for x in p]})
    return res


def pitch(x, k):
    """Shift pitch by factor k (the clip is synthesized at speed / k first, so the pace is unchanged)."""
    return x if k == 1 else np.interp(np.arange(0, len(x) - 1, k), np.arange(len(x)), x).astype(np.float32)


def robot(x, sr):
    t = np.arange(len(x)) / sr
    d = int(0.011 * sr)
    y = x * (0.72 + 0.28 * np.sign(np.sin(2 * np.pi * 52 * t)))
    y[d:] += 0.45 * y[:-d]
    return (y * 0.8).astype(np.float32)


def main():
    from concurrent.futures import ThreadPoolExecutor
    from faster_whisper import WhisperModel
    ap = argparse.ArgumentParser(); ap.add_argument("--model", required=True); ap.add_argument("--whisper", required=True); args = ap.parse_args()
    script = json.loads((ROOT / "scripts" / "voiceover.json").read_text())
    tts = Kokoro(str(pathlib.Path(args.model) / "model.onnx"), str(pathlib.Path(args.model) / "voices.npz"))
    asr = WhisperModel(args.whisper, device="cpu", compute_type="int8", cpu_threads=2, num_workers=2)
    out = ROOT / "public" / "vo"; sr = 24000

    def line(g):
        v, sp, k = script["voices"][g["who"]]
        a, _ = tts.create(g["text"], voice=v, speed=sp / k, lang=script["lang"])
        c = pitch(trim(np.asarray(a, dtype=np.float32), sr), k)
        c = c * (0.09 / max(1e-6, np.sqrt(np.mean(c[np.abs(c) > 0.02] ** 2))))  # every line equally loud
        n = int(len(c) * 16000 / sr)
        a16 = np.interp(np.linspace(0, len(c) - 1, n), np.arange(len(c)), c).astype(np.float32)
        segs, _ = asr.transcribe(np.concatenate([a16, np.zeros(4800, np.float32)]), language="en", word_timestamps=True, beam_size=5, initial_prompt=g["caption"])
        ws = [(w.word.strip(), w.start, w.end) for x in segs for w in x.words]
        return (robot(c, sr) if g["who"] == "rulebot" else c), ws

    todo = [g for sc in script["scenes"] for g in sc["segments"]]
    with ThreadPoolExecutor(2) as ex:
        res = dict(zip([g["key"] for g in todo], ex.map(line, todo)))
    cursor, scenes, env = 0.0, [], []
    for sc in script["scenes"]:
        parts, segs, words, t = [], [], [], 0.0
        for g in sc["segments"]:
            c, ws = res[g["key"]]
            segs.append({"key": g["key"], "who": g["who"], "caption": g["caption"], "s": round(t, 3), "e": round(t + len(c) / sr, 3)})
            w2 = [{"w": w, "s": round(t + a, 3), "e": round(t + b, 3)} for w, a, b in ws]; words += w2
            heard = " ".join(w["w"] for w in w2)
            if difflib.SequenceMatcher(a=[norm(x) for x in g["caption"].split()], b=[norm(x) for x in heard.split()]).ratio() < 0.75: print("CHECK", g["key"], "|", heard, "|", g["caption"])
            p = np.zeros(int(g["pause"] * sr), np.float32); parts += [c, p]; t += (len(c) + len(p)) / sr
        audio = np.concatenate(parts); audio = np.clip(audio, -0.98, 0.98); sf.write(out / f"{sc['id']}.wav", audio, sr, subtype="PCM_16")
        caps = []
        for g in segs:
            toks = g["caption"].split(); inside = [w for w in words if w["s"] >= g["s"] - 0.02 and w["e"] <= g["e"] + 0.4]
            caps += [{**c, "who": g["who"]} for c in pages(toks, align(toks, inside, g["s"], g["e"]), g["e"])]
        dur = len(audio) / sr; L = sc["lead"] + dur + sc["hold"]
        scenes.append({"id": sc["id"], "title": sc["title"], "start": round(cursor, 3), "duration": round(L, 3), "vo": {"at": round(cursor + sc["lead"], 3), "duration": round(dur, 3), "segments": segs, "captions": caps}})
        for i in range(int(dur * 30)):  # loudness per video frame, drives the mouths
            f = round((cursor + sc["lead"]) * 30) + i
            while len(env) <= f: env.append(0)
            x = audio[i * 800:(i + 1) * 800]; env[f] = int(min(9, np.sqrt(np.mean(x ** 2)) * 60))
        print(f"{sc['id']} @ {cursor:6.1f}s {L:5.1f}s  {sc['title']}")
        cursor += L
    (ROOT / "src" / "timeline.json").write_text(json.dumps({"total": round(cursor, 3), "scenes": scenes, "env": "".join(map(str, env))}))
    print(f"total {cursor:.1f}s")


if __name__ == "__main__":
    main()
