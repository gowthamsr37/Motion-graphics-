"""Soundscape at 48 kHz: dark drone 22 dB under the voice in story shots, silent while teaching (shots "p:"), rain on the city, soft hits in the gaps."""
import json, pathlib, re, numpy as np, soundfile as sf
R = pathlib.Path(__file__).resolve().parent.parent; TL = json.load(open(R / "src/timeline.json")); v, SR = sf.read(R / "public/voice.wav"); F = 48000; T = TL["total"]; n = int(T * F); t = np.arange(n) / F; rng = np.random.default_rng(3); db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9); S = TL["shots"]; G = {g["key"]: g for g in TL["segs"]}
def lp(x, fc): f = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1 / F); return np.fft.irfft(f / np.sqrt(1 + (q / fc) ** 4), len(x))
def env(on, fade):  # 0..1 envelope that is up in the shots where on(id) is true
    e = np.zeros(n); [e.__setitem__(slice(int(s["a"] * F), int(s["b"] * F)), 1) for s in S if on(s["id"])]; w = int(fade * F); c = np.cumsum(np.concatenate([np.full(w, e[0]), e, np.full(w, e[-1])])); return np.clip((c[2 * w:] - c[:-2 * w]) / (2 * w), 0, 1)[:n]
y = np.zeros(n)
for m, g, w in [(38, 1, .07), (45, .6, .11), (50, .45, .05), (53, .3, .09), (57, .22, .13)]:
    f = 440 * 2 ** ((m - 69) / 12); y += g * (.65 + .35 * np.sin(2 * np.pi * w * t + m)) * (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 1.004 * t) + .25 * np.sin(4 * np.pi * f * t))
vo = db(v[np.abs(v) > .01]); y *= 10 ** ((vo - 22 - db(y)) / 20); teach = lambda i: i[0] == "d" or i in ("w1", "w2", "w3", "w4"); story = lambda i: not teach(i)
mu = y * env(story, .7) * np.clip(t * 5, 0, 1) * np.clip((T - t) / 1.2, 0, 1)
q = rng.normal(0, 1, F * 20); q = lp(q, 2600) - lp(q, 300); rain = np.tile(q, int(T // 20) + 1)[:n]; rain *= 10 ** ((vo - 25 - db(rain)) / 20) * (env(lambda i: i == "city", .35) + .7 * env(lambda i: i in ("kate", "rosa"), .3))
fx = np.zeros(n)
def add(at, y, g): i = max(0, int(at * F)); y = y[:max(0, n - i)]; fx[i:i + len(y)] += g * y
u = np.arange(int(1.8 * F)) / F; hit = np.sin(2 * np.pi * (38 * u + 14 * (1 - np.exp(-u * 9)))) * np.exp(-u * 3.2) + .1 * lp(rng.normal(0, 1, len(u)), 900) * np.exp(-u * 9)
w = np.arange(int(2.6 * F)) / F; swell = lp(rng.normal(0, 1, len(w)), 900) * np.sin(np.pi * w / 2.6) ** 2
b = np.arange(int(1.4 * F)) / F; bell = sum(a * np.sin(2 * np.pi * f * b) for f, a in ((1318, .6), (1976, .3), (2637, .12))) * np.exp(-b * 5)
W = lambda k, x: next(z["s"] for z in G[k]["words"] if re.sub(r"^[^a-z0-9$]+", "", z["w"].lower()).startswith(x))
DS = {s["id"]: s["a"] for s in S}; first = lambda k: G[k]["s"]
for s in S[1:]:
    if s["id"] in ("hood", "wall", "city"): add(s["a"] - .02, hit, .11)
    elif story(s["id"]): add(s["a"] - .02, hit, .06)
add(0, hit, .13); add(DS["city"] + .3, swell, .03)
r_ = np.arange(int(.35 * F)) / F; slide = lp(rng.normal(0, 1, len(r_)), 2600) * np.exp(-((r_ - .16) / .07) ** 2)
p_ = np.arange(int(.4 * F)) / F; pen = lp(rng.normal(0, 1, len(p_)), 5000) * np.sin(np.pi * p_ / .4) * (.6 + .4 * np.sin(p_ * 70))
th = np.arange(int(.3 * F)) / F; thud = np.sin(2 * np.pi * 95 * th * np.exp(-th * 5)) * np.exp(-th * 22) + .35 * lp(rng.normal(0, 1, len(th)), 2500) * np.exp(-th * 60)
z = np.arange(int(.62 * F)) / F; buzz = lp((np.sin(2 * np.pi * 155 * z) + .5 * np.sin(2 * np.pi * 310 * z) + .2 * np.sin(2 * np.pi * 465 * z)) * ((z < .22) | ((z > .32) & (z < .54))), 1200)
def mark(d): m = np.arange(int(d * F)) / F; q = rng.normal(0, 1, len(m)); return (lp(q, 5200) - lp(q, 1500)) * np.abs(np.sin(2 * np.pi * 5.2 * m + .8 * np.sin(9 * m))) ** 1.5 * np.clip(m / .03, 0, 1) * np.clip((d - m) / .05, 0, 1)
for x in (DS["phones"] + .3, W("a2", "$25,000") - .3): add(x, buzz, .035)
for x in [DS["d0"] + .08, DS["d1"] + .08, W("b4", "divide") - .32, first("b5") - .3, DS["d2"] + .08, DS["d3"] + .08] + [first("l1") + .13 + i * .14 for i in range(4)]: add(x, slide, .06)
add(W("c2", "no") - .12, thud, .18); add(W("k1", "meet") - .1, hit, .05)
for x_ in ("night", "half", "fast", "phone"): add(W("k1", x_) - .15, thud, .13)
for k_, x_ in (("d2", "night"), ("e1", "greedy"), ("f2", "fast"), ("g1", "strange")): add(W(k_, x_) - .3, mark(1.3), .055)
for x in (W("b2", "249") - .05, W("b5", "safest") - .2): add(x, pen, .03)
for k_, x_ in (("h1", "no"), ("m1", "$9,990"), ("a3", "four")): add(W(k_, x_) - .05, hit, .06)
for k_, x_ in (("b5", "safest"), ("d2", "14"), ("e1", "half"), ("f2", "1"), ("g1", "new"), ("i2", "99"), ("j1", "354"), ("l2", "many"), ("l3", "data"), ("l4", "normal"), ("l5", "wrong")): add(W(k_, x_) + .1, bell, .02)
x = np.interp(t, np.arange(len(v)) / SR, v); mix = x + mu + rain + fx; sf.write(R / "public/mix.wav", np.stack([mix, mix], 1), F, subtype="PCM_16")
def under(ids): z = np.concatenate([(mu + rain)[int(g["s"] * F):int(g["e"] * F)] for g in TL["segs"] if ids(g["shot"])]); return db(z)
print("voice %.1f | bed in story %.1f | bed while teaching %.1f | peak %.2f" % (vo, under(story), under(teach), np.abs(mix).max()))
