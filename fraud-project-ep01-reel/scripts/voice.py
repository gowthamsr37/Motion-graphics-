"""Voice, caption timing and soundscape for the whole episode. Usage: python scripts/voice.py <models dir>"""
import sys, json, re, importlib.util, pathlib, difflib, numpy as np, soundfile as sf
from concurrent.futures import ThreadPoolExecutor
R = pathlib.Path(__file__).resolve().parent.parent; M = sys.argv[1]; sys.path.insert(0, str(R / "scripts"))
sp = importlib.util.spec_from_file_location("gv", R.parent / "fraud-project-ep01-yt/scripts/gen-voice.py"); gv = importlib.util.module_from_spec(sp); sp.loader.exec_module(gv)
from faster_whisper import WhisperModel
from script import L
SR = 24000; V = dict(n=("af_heart", 1.0), amy=("af_heart", .95), mia=("af_heart", 1.0), sam=("am_puck", .95), ben=("am_puck", .97), tim=("am_puck", 1.02))
say = lambda s: re.sub(r"\{(.*?)\|(.*?)\}", r"\1", s); show = lambda s: re.sub(r"\{(.*?)\|(.*?)\}", r"\2", s)
tts = gv.Kokoro(M + "/kokoro/model.onnx", M + "/kokoro/voices.npz"); asr = WhisperModel(M + "/whisper-small-en", device="cpu", compute_type="int8", cpu_threads=2, num_workers=2)
def line(q):
    k, shot, who, text, p = q; a, _ = tts.create(say(text), voice=V[who][0], speed=V[who][1], lang="en-us"); a = gv.trim(np.asarray(a, np.float32), SR); a = a * (.085 / np.sqrt(np.mean(a[np.abs(a) > .02] ** 2)))
    a16 = np.interp(np.linspace(0, len(a) - 1, int(len(a) * 2 / 3)), np.arange(len(a)), a).astype(np.float32); ws = [(w.word.strip(), w.start, w.end) for s in asr.transcribe(np.concatenate([a16, np.zeros(6000, np.float32)]), language="en", word_timestamps=True, initial_prompt=show(text))[0] for w in s.words]
    heard = " ".join(w[0] for w in ws); r = max(difflib.SequenceMatcher(None, re.sub(r"\W", "", x.lower()), re.sub(r"\W", "", heard.lower())).ratio() for x in (show(text), say(text)))
    if r < .9: print("CHECK", k, round(r, 2), "|", heard)
    return a, ws
with ThreadPoolExecutor(2) as ex: res = list(ex.map(line, L))
cur = 0.25; segs, caps, out = [], [], [np.zeros(int(cur * SR), np.float32)]
for (k, shot, who, text, p), (a, ws) in zip(L, res):
    d = len(a) / SR; toks = show(text).split(); t = gv.align(toks, [{"w": w, "s": cur + s, "e": min(cur + e, cur + d)} for w, s, e in ws], cur, cur + d)
    segs.append(dict(key=k, shot=shot, who=who, s=round(cur, 3), e=round(cur + d, 3), words=[dict(w=w, s=round(x, 3), e=round(y, 3)) for w, (x, y) in zip(toks, t)])); caps += [{**c, "who": who} for c in gv.pages(toks, t, cur + d, 30)]
    out += [a, np.zeros(int(p * SR), np.float32)]; cur += d + p
v = np.concatenate(out); T = len(v) / SR; sf.write(R / "public/voice.wav", v, SR); shots = []
for g in segs:
    if not shots or shots[-1]["id"] != g["shot"]: shots.append(dict(id=g["shot"], a=0 if not shots else round(g["s"] - .28, 3)))
for i, s in enumerate(shots): s["b"] = shots[i + 1]["a"] if i + 1 < len(shots) else round(T, 3)
json.dump(dict(total=round(T, 3), shots=shots, segs=segs, caps=caps), open(R / "src/timeline.json", "w"), separators=(",", ":")); print("total %.1f s, %d shots, %d lines" % (T, len(shots), len(segs)))
