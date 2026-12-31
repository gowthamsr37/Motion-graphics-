"""Soundscape at 48 kHz: dark drone 22 dB under the voice in story shots, silent while teaching (shots "p:" and "b:"), rain on the city, soft hits in the gaps."""
import json, pathlib, re, numpy as np, soundfile as sf
R = pathlib.Path(__file__).resolve().parent.parent; TL = json.load(open(R / "src/timeline.json")); v, SR = sf.read(R / "public/voice.wav"); F = 48000; T = TL["total"]; n = int(T * F); t = np.arange(n) / F; rng = np.random.default_rng(3); db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9); S = TL["shots"]; G = {g["key"]: g for g in TL["segs"]}
def lp(x, fc): f = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1 / F); return np.fft.irfft(f / np.sqrt(1 + (q / fc) ** 4), len(x))
def env(on, fade):  # 0..1 envelope that is up in the shots where on(id) is true
    e = np.zeros(n); [e.__setitem__(slice(int(s["a"] * F), int(s["b"] * F)), 1) for s in S if on(s["id"])]; w = int(fade * F); c = np.cumsum(np.concatenate([np.full(w, e[0]), e, np.full(w, e[-1])])); return np.clip((c[2 * w:] - c[:-2 * w]) / (2 * w), 0, 1)[:n]
y = np.zeros(n)
for m, g, w in [(38, 1, .07), (45, .6, .11), (50, .45, .05), (53, .3, .09), (57, .22, .13)]:
    f = 440 * 2 ** ((m - 69) / 12); y += g * (.65 + .35 * np.sin(2 * np.pi * w * t + m)) * (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 1.004 * t) + .25 * np.sin(4 * np.pi * f * t))
vo = db(v[np.abs(v) > .01]); y *= 10 ** ((vo - 22 - db(y)) / 20); teach = lambda i: i[:2] in ("p:", "b:"); story = lambda i: not teach(i)
mu = y * env(story, .7) * np.clip(t / 2, 0, 1) * np.clip((T - t) / 2.5, 0, 1)
def bed(lo, hi, down, ids, fade=.4): q = rng.normal(0, 1, F * 20); q = lp(q, hi) - lp(q, lo); q = np.tile(q, int(T // 20) + 1)[:n]; return q * 10 ** ((vo - down - db(q)) / 20) * env(ids, fade)
rain = bed(300, 2600, 25, lambda i: i in ("atm", "city", "end")) + bed(150, 900, 28, lambda i: i in ("kate", "kate2", "rosa")) + bed(60, 420, 36, story)  # street rain | rain behind glass | quiet room
fx = np.zeros(n)
def add(at, y, g): i = max(0, int(at * F)); y = y[:max(0, n - i)]; fx[i:i + len(y)] += g * y
u = np.arange(int(1.8 * F)) / F; hit = np.sin(2 * np.pi * (38 * u + 14 * (1 - np.exp(-u * 9)))) * np.exp(-u * 3.2) + .1 * lp(rng.normal(0, 1, len(u)), 900) * np.exp(-u * 9)
b = np.arange(int(1.4 * F)) / F; bell = sum(a * np.sin(2 * np.pi * f * b) for f, a in ((1318, .6), (1976, .3), (2637, .12))) * np.exp(-b * 5)
z = np.arange(int(.62 * F)) / F; buzz = (np.sin(2 * np.pi * 155 * z) + .5 * np.sin(2 * np.pi * 310 * z) + .2 * np.sin(2 * np.pi * 465 * z)) * ((z < .22) | ((z > .32) & (z < .54))); buzz = lp(buzz, 1200)
p = np.arange(int(.12 * F)) / F; pin = lp(rng.normal(0, 1, len(p)), 5200) * np.exp(-p * 70) + .8 * np.sin(2 * np.pi * 210 * p) * np.exp(-p * 45)
def pen(d): m = np.arange(int(d * F)) / F; q = rng.normal(0, 1, len(m)); return (lp(q, 5200) - lp(q, 1500)) * np.abs(np.sin(2 * np.pi * 5.2 * m + .8 * np.sin(9 * m))) ** 1.5 * np.clip(m / .03, 0, 1) * np.clip((d - m) / .05, 0, 1)
r = np.arange(int(2.4 * F)) / F; rise = lp(rng.normal(0, 1, len(r)), 1500) * (r / 2.4) ** 3 * np.clip((2.4 - r) / .04, 0, 1)
r_ = np.arange(int(.35 * F)) / F; slide = lp(rng.normal(0, 1, len(r_)), 2600) * np.exp(-((r_ - .16) / .07) ** 2)
hb = np.arange(int(.5 * F)) / F; beat = np.sin(2 * np.pi * 52 * hb) * np.exp(-hb * 16) + .7 * np.where(hb > .22, np.sin(2 * np.pi * 47 * (hb - .22)) * np.exp(-np.clip(hb - .22, 0, 1) * 17), 0)
W = lambda k, x: next(q["s"] for q in G[k]["words"] if re.sub(r"^[^a-z0-9$]+", "", q["w"].lower()).startswith(x)); sh = {s["id"]: s for s in S}
for s in S[1:]:
    if s["id"] in ("phones", "title", "end", "hood"): add(s["a"] - .02, hit, .10)
    elif story(s["id"]): add(s["a"] - .02, hit, .03)
x0 = sh["phones"]["a"] + .5
while x0 < sh["night"]["a"] - .4: add(x0, beat, .10); x0 += 1.0
add(sh["title"]["a"] - 2.4, rise, .05)
for at in (W("a3", "gone") - .35, W("a4", "same") - .1, W("a5", "$4,782") + 1.2, W("f7", "warning") - .3): add(at, buzz, .035)
for k_, x_, d_ in [("f8", "night", 1.1), ("g8", "greedy", 1.4), ("h5", "fast", 1.4), ("i5", "strange", 1.4)]: add(W(k_, x_) - .35, pen(d_), .055)
add(W("f8", "night") - .5, pin, .10); add(G["b5"]["s"] + .5, pen(1.2), .045)
for x_ in ("night", "half", "fast", "phone"): add(W("k6", x_) - .25, pen(.45), .05)
for k_, x_ in [("d3", "out"), ("e4", "4"), ("j3", "1,253"), ("j5", "declined"), ("j10", "three")]: add(W(k_, x_) - .05, hit, .05)
for k_, x_ in [("d6", "lowest"), ("f6", "22"), ("g7", "54%"), ("h4", "5"), ("i4", "ten"), ("k5", "99"), ("k7", "354"), ("m3", "always")]: add(W(k_, x_) - .02, bell, .02)
for k_ in ("l2", "l3", "l4", "l5"): add(G[k_]["s"] - .22, slide, .045)
x = np.interp(t, np.arange(len(v)) / SR, v); mix = x + mu + rain + fx; sf.write(R / "public/mix.wav", np.stack([mix, mix], 1), F, subtype="PCM_16")
def under(ids): z = np.concatenate([(mu + rain)[int(g["s"] * F):int(g["e"] * F)] for g in TL["segs"] if ids(g["shot"])]); return db(z)
print("voice %.1f | bed in story %.1f | bed while teaching %.1f | peak %.2f" % (vo, under(story), under(teach), np.abs(mix).max()))
