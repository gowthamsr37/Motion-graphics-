"""Narration, captions and soundscape for the realistic test. Usage: python scripts/voice.py <models dir>"""
import sys, json, importlib.util, pathlib, numpy as np, soundfile as sf
R = pathlib.Path(__file__).resolve().parent.parent; M = sys.argv[1]; sys.argv = sys.argv[:1]
sp = importlib.util.spec_from_file_location("gv", R.parent / "fraud-project-ep01-yt/scripts/gen-voice.py"); gv = importlib.util.module_from_spec(sp); sp.loader.exec_module(gv)
from faster_whisper import WhisperModel
SR = 24000; tts = gv.Kokoro(M + "/kokoro/model.onnx", M + "/kokoro/voices.npz"); asr = WhisperModel(M + "/whisper-small-en", device="cpu", compute_type="int8", cpu_threads=4)
# key, shot, speaker, spoken text, caption (exact figures on screen), pause after
L = [("a1", "city", "n", "October fourteenth.", "October 14th.", .45), ("a2", "city", "n", "While Ohio sleeps,", "While Ohio sleeps,", .12),
     ("b1", "hacker", "n", "somebody is emptying bank accounts.", "somebody is emptying bank accounts.", .7),
     ("c1", "count", "n", "By the end of the month, five hundred and twenty payments are stolen.", "By the end of the month, 520 payments are stolen.", .35), ("c2", "count", "n", "The bank's alarm catches eight.", "The bank's alarm catches 8.", .9),
     ("d1", "room", "n", "The CEO asks one simple question. How much did we lose?", "The CEO asks one simple question. How much did we lose?", .55),
     ("d2", "room", "n", "Finance says, two point two million dollars.", "Finance says, $2.2 million.", .25), ("d3", "room", "n", "The fraud team says, one point four million.", "The fraud team says, $1.4 million.", .4),
     ("e1", "mia", "n", "And Mia, the junior data scientist, gets eight hundred and forty thousand.", "And Mia, the junior data scientist, gets $840,000.", .6),
     ("f1", "room2", "n", "Same file. Three different answers.", "Same file. Three different answers.", .8),
     ("g1", "sam", "n", "So the file lands on Sam's desk.", "So the file lands on Sam's desk.", .5), ("g2", "sam", "sam", "Before we catch the thief, we find out what broke the data.", "Before we catch the thief, we find out what broke the data.", .8),
     ("h1", "title", "n", "This is case one. The data is lying.", "This is case one. The data is lying.", 2.6)]
V = dict(n=("af_heart", .94), sam=("am_puck", .95)); cur = 1.3; segs, caps, out = [], [], [np.zeros(int(cur * SR))]
for k, shot, who, text, cap, p in L:
    a, _ = tts.create(text, voice=V[who][0], speed=V[who][1], lang="en-us"); a = gv.trim(np.asarray(a, np.float32), SR); a = a * (.085 / np.sqrt(np.mean(a[np.abs(a) > .02] ** 2))); d = len(a) / SR
    a16 = np.interp(np.linspace(0, len(a) - 1, int(len(a) * 2 / 3)), np.arange(len(a)), a).astype(np.float32); ws = [(w.word.strip(), w.start, w.end) for s in asr.transcribe(np.concatenate([a16, np.zeros(6000, np.float32)]), language="en", word_timestamps=True, initial_prompt=cap)[0] for w in s.words]
    print(k, "|", " ".join(w[0] for w in ws)); toks = cap.split(); t = gv.align(toks, [{"w": w, "s": cur + s, "e": min(cur + e, cur + d)} for w, s, e in ws], cur, cur + d)
    segs.append(dict(key=k, shot=shot, who=who, s=round(cur, 3), e=round(cur + d, 3), words=[dict(w=w, s=x, e=y) for w, (x, y) in zip(toks, t)])); caps += [{**c, "who": who} for c in gv.pages(toks, t, cur + d)]
    out += [a, np.zeros(int(p * SR), np.float32)]; cur += d + p
v = np.concatenate(out); T = len(v) / SR; sf.write(R / "public/voice.wav", v, SR)
S = {}
for g in segs: S.setdefault(g["shot"], g["s"])
keys = list(S); shots = [dict(id=k, a=0 if i == 0 else round(S[k] - (.12 if k == "hacker" else .3), 3)) for i, k in enumerate(keys)]
for i, s in enumerate(shots): s["b"] = shots[i + 1]["a"] if i + 1 < len(shots) else round(T, 3)
json.dump(dict(total=round(T, 3), shots=shots, segs=segs, caps=caps), open(R / "src/timeline.json", "w")); print("total", round(T, 1), [(s["id"], s["a"]) for s in shots])

# ---- soundscape at 48 kHz: a dark drone 22 dB under the voice, quiet rain, and soft hits placed in the gaps ----
F = 48000; n = int(T * F); t = np.arange(n) / F; rng = np.random.default_rng(3); db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
def lp(x, fc): f = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1 / F); return np.fft.irfft(f / np.sqrt(1 + (q / fc) ** 4), len(x))
def drone():
    y = np.zeros(n)
    for m, g, w in [(38, 1, .07), (45, .6, .11), (50, .45, .05), (53, .3, .09), (57, .22, .13)]:
        f = 440 * 2 ** ((m - 69) / 12); y += g * (.65 + .35 * np.sin(2 * np.pi * w * t + m)) * (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 1.004 * t) + .25 * np.sin(4 * np.pi * f * t))
    beat = np.exp(-((t % 1.6) * 7)) * np.sin(2 * np.pi * 49 * (t % 1.6)); return y + 1.6 * beat * np.clip((t - shots[1]["a"]) / 4, 0, 1)
vo = db(v[np.abs(v) > .01]); mu = drone(); mu *= 10 ** ((vo - 22 - db(mu)) / 20) * np.clip(t / 1, 0, 1) * np.clip((T - t) / 1.6, 0, 1)
rain = lp(rng.normal(0, 1, n), 2600) - lp(rng.normal(0, 1, n), 300); rain *= 10 ** ((vo - 25 - db(rain)) / 20); c = shots[1]["a"]; rain *= np.clip(t / .5, 0, 1) * np.where(t < c, 1, np.clip(1 - (t - c) / .6, 0, 1) * .4)
fx = np.zeros(n)
def add(at, y, g): i = max(0, int(at * F)); y = y[:max(0, n - i)]; fx[i:i + len(y)] += g * y
u = np.arange(int(1.6 * F)) / F; hit = np.sin(2 * np.pi * (38 * u + 14 * (1 - np.exp(-u * 9)))) * np.exp(-u * 3.4) + .12 * lp(rng.normal(0, 1, len(u)), 900) * np.exp(-u * 9)
w = np.arange(int(.9 * F)) / F; rise = lp(rng.normal(0, 1, len(w)), 1500) * (w / .9) ** 3; k = np.arange(int(.03 * F)) / F; tick = rng.normal(0, 1, len(k)) * np.exp(-k * 260)
for s in shots[1:]: add(s["a"] - .02, hit, .13 if s["id"] in ("hacker", "count", "title") else .07)
add(shots[1]["a"] - .9, rise, .05); add(shots[-1]["a"] - .9, rise, .06)
word = lambda key, i: next(g for g in segs if g["key"] == key)["words"][i]["s"]
for a, m in ((word("d1", 6), 16), (shots[4]["a"] + .3, 26)):
    for j in range(m): add(a + j * .062 + rng.random() * .02, tick, .022)
y = np.interp(t, np.arange(len(v)) / SR, v); mix = y + mu + rain + fx; sf.write(R / "public/mix.wav", np.stack([mix, mix], 1), F, subtype="PCM_24")
q = np.concatenate([(mu + rain)[int(g["s"] * F):int(g["e"] * F)] for g in segs]); print("voice %.1f dB, bed under voice %.1f dB" % (vo, db(q)))
