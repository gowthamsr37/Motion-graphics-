"""Soundscape at 48 kHz: dark drone 22 dB under the voice in story shots, silent while teaching (shots "p:"), rain on the city, soft hits in the gaps."""
import json, pathlib, numpy as np, soundfile as sf
R = pathlib.Path(__file__).resolve().parent.parent; TL = json.load(open(R / "src/timeline.json")); v, SR = sf.read(R / "public/voice.wav"); F = 48000; T = TL["total"]; n = int(T * F); t = np.arange(n) / F; rng = np.random.default_rng(3); db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9); S = TL["shots"]; G = {g["key"]: g for g in TL["segs"]}
def lp(x, fc): f = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1 / F); return np.fft.irfft(f / np.sqrt(1 + (q / fc) ** 4), len(x))
def env(on, fade):  # 0..1 envelope that is up in the shots where on(id) is true
    e = np.zeros(n); [e.__setitem__(slice(int(s["a"] * F), int(s["b"] * F)), 1) for s in S if on(s["id"])]; w = int(fade * F); c = np.cumsum(np.concatenate([np.full(w, e[0]), e, np.full(w, e[-1])])); return np.clip((c[2 * w:] - c[:-2 * w]) / (2 * w), 0, 1)[:n]
y = np.zeros(n)
for m, g, w in [(38, 1, .07), (45, .6, .11), (50, .45, .05), (53, .3, .09), (57, .22, .13)]:
    f = 440 * 2 ** ((m - 69) / 12); y += g * (.65 + .35 * np.sin(2 * np.pi * w * t + m)) * (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 1.004 * t) + .25 * np.sin(4 * np.pi * f * t))
vo = db(v[np.abs(v) > .01]); y *= 10 ** ((vo - 22 - db(y)) / 20); story = lambda i: not i.startswith("d")
mu = y * env(story, .7) * np.clip(t * 5, 0, 1) * np.clip((T - t) / 1.2, 0, 1)
q = rng.normal(0, 1, F * 20); q = lp(q, 2600) - lp(q, 300); rain = np.tile(q, int(T // 20) + 1)[:n]; rain *= 10 ** ((vo - 25 - db(rain)) / 20) * env(lambda i: i == "end", .35)
fx = np.zeros(n)
def add(at, y, g): i = max(0, int(at * F)); y = y[:max(0, n - i)]; fx[i:i + len(y)] += g * y
u = np.arange(int(1.8 * F)) / F; hit = np.sin(2 * np.pi * (38 * u + 14 * (1 - np.exp(-u * 9)))) * np.exp(-u * 3.2) + .1 * lp(rng.normal(0, 1, len(u)), 900) * np.exp(-u * 9)
w = np.arange(int(2.6 * F)) / F; swell = lp(rng.normal(0, 1, len(w)), 900) * np.sin(np.pi * w / 2.6) ** 2
b = np.arange(int(1.4 * F)) / F; bell = sum(a * np.sin(2 * np.pi * f * b) for f, a in ((1318, .6), (1976, .3), (2637, .12))) * np.exp(-b * 5)
W = lambda k, x: next(z["s"] for z in G[k]["words"] if z["w"].lower().startswith(x))
DS = {s["id"]: s["a"] for s in S}; first = lambda k: G[k]["s"]
for s in S[1:]:
    if s["id"] in ("thief2", "end"): add(s["a"] - .02, hit, .11)
    elif not s["id"].startswith("d"): add(s["a"] - .02, hit, .06)
add(0, hit, .12); add(DS["end"] + .3, swell, .035)
r_ = np.arange(int(.35 * F)) / F; slide = lp(rng.normal(0, 1, len(r_)), 2600) * np.exp(-((r_ - .16) / .07) ** 2)
p_ = np.arange(int(.4 * F)) / F; pen = lp(rng.normal(0, 1, len(p_)), 5000) * np.sin(np.pi * p_ / .4) * (.6 + .4 * np.sin(p_ * 70))
th = np.arange(int(.3 * F)) / F; thud = np.sin(2 * np.pi * 95 * th * np.exp(-th * 5)) * np.exp(-th * 22) + .35 * lp(rng.normal(0, 1, len(th)), 2500) * np.exp(-th * 60)
for x in [first("b1") - .22, first("b2") - .17, first("b3") - .17, DS["d1"] + .08, first("c4") - .12, first("c5") - .07, DS["d2"] + .08, first("e4") - .07, W("e5", "one") - .17, DS["d3"] + .08, first("h1") + .15, first("h1") + .31, first("h1") + .47, DS["d5"] + .13]: add(x, slide, .06)
for i in range(3): add(W("b4", "wrong") - .1 + i * .2, thud, .16)
for x in [W("c2", "dollar") - .1, W("e5", "payment") - .15, W("i1", "212") - .15]: add(x, pen, .03)
for k_, x_ in [("c3", "blank"), ("f2", "46%"), ("f4", "fingerprint")]: add(W(k_, x_) - .05, hit, .06)
for k_, x_ in [("c5", "after"), ("g1", "$1.7"), ("h2", "right"), ("h3", "unique"), ("h4", "missing")]: add(W(k_, x_) + .28, bell, .022)
x = np.interp(t, np.arange(len(v)) / SR, v); mix = x + mu + rain + fx; sf.write(R / "public/mix.wav", np.stack([mix, mix], 1), F, subtype="PCM_16")
def under(ids): z = np.concatenate([(mu + rain)[int(g["s"] * F):int(g["e"] * F)] for g in TL["segs"] if ids(g["shot"])]); return db(z)
print("voice %.1f | bed in story %.1f | bed while teaching %.1f | peak %.2f" % (vo, under(story), under(lambda i: i.startswith("d")), np.abs(mix).max()))
