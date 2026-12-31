"""Soundscape at 48 kHz: dark drone 22 dB under the voice in story shots, silent while teaching (shots "p:"), rain on the city, soft hits in the gaps."""
import json, pathlib, numpy as np, soundfile as sf
R = pathlib.Path(__file__).resolve().parent.parent; TL = json.load(open(R / "src/timeline.json")); v, SR = sf.read(R / "public/voice.wav"); F = 48000; T = TL["total"]; n = int(T * F); t = np.arange(n) / F; rng = np.random.default_rng(3); db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9); S = TL["shots"]; G = {g["key"]: g for g in TL["segs"]}
def lp(x, fc): f = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1 / F); return np.fft.irfft(f / np.sqrt(1 + (q / fc) ** 4), len(x))
def env(on, fade):  # 0..1 envelope that is up in the shots where on(id) is true
    e = np.zeros(n); [e.__setitem__(slice(int(s["a"] * F), int(s["b"] * F)), 1) for s in S if on(s["id"])]; w = int(fade * F); c = np.cumsum(np.concatenate([np.full(w, e[0]), e, np.full(w, e[-1])])); return np.clip((c[2 * w:] - c[:-2 * w]) / (2 * w), 0, 1)[:n]
y = np.zeros(n)
for m, g, w in [(38, 1, .07), (45, .6, .11), (50, .45, .05), (53, .3, .09), (57, .22, .13)]:
    f = 440 * 2 ** ((m - 69) / 12); y += g * (.65 + .35 * np.sin(2 * np.pi * w * t + m)) * (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 1.004 * t) + .25 * np.sin(4 * np.pi * f * t))
vo = db(v[np.abs(v) > .01]); y *= 10 ** ((vo - 22 - db(y)) / 20); story = lambda i: not i.startswith("p:") and not i.startswith("work")
mu = y * env(story, .7) * np.clip(t, 0, 1) * np.clip((T - t) / 2.5, 0, 1)
q = rng.normal(0, 1, F * 20); q = lp(q, 2600) - lp(q, 300); rain = np.tile(q, int(T // 20) + 1)[:n]; rain *= 10 ** ((vo - 25 - db(rain)) / 20) * env(lambda i: i in ("city", "count", "city2"), .35)
fx = np.zeros(n)
def add(at, y, g): i = max(0, int(at * F)); y = y[:max(0, n - i)]; fx[i:i + len(y)] += g * y
u = np.arange(int(1.8 * F)) / F; hit = np.sin(2 * np.pi * (38 * u + 14 * (1 - np.exp(-u * 9)))) * np.exp(-u * 3.2) + .1 * lp(rng.normal(0, 1, len(u)), 900) * np.exp(-u * 9)
w = np.arange(int(2.6 * F)) / F; swell = lp(rng.normal(0, 1, len(w)), 900) * np.sin(np.pi * w / 2.6) ** 2
b = np.arange(int(1.4 * F)) / F; bell = sum(a * np.sin(2 * np.pi * f * b) for f, a in ((1318, .6), (1976, .3), (2637, .12))) * np.exp(-b * 5)
W = lambda k, x: next(z["s"] for z in G[k]["words"] if z["w"].lower().startswith(x))
strong = {"hacker", "count", "title", "clue1", "clue2", "clue3", "clue4", "hacker2", "end"}
for s in S[1:]:
    if s["id"] in strong: add(s["a"] - .02, hit, .11)
    elif story(s["id"]): add(s["a"] - .02, hit, .035)
c = next(s for s in S if s["id"] == "count"); add(c["a"] + .7, swell, .035); add(W("a7", "8") + .32, bell, .028); add(W("a5", "$9,990") - .33, bell, .03); add(W("e3", "october") - .05, hit, .06)
lowhit = lambda k, x, g=.045: add(W(k, x) - .05, hit, g)
for k_, x_ in [("d3", "$840"), ("d6", "13,498"), ("e4", "1,197"), ("e13", "46"), ("f5", "46%"), ("f9", "almost"), ("g2", "18")]: lowhit(k_, x_)
for k_, x_ in [("d14", "jumps"), ("e17", "total"), ("g8", "41"), ("g10", "one"), ("h5", "$1,703")]: add(W(k_, x_) + .25, bell, .02)
r_ = np.arange(int(.35 * F)) / F; slide = lp(rng.normal(0, 1, len(r_)), 2600) * np.exp(-((r_ - .16) / .07) ** 2)
for s in S:
    if s["id"].startswith("clue"): add(s["a"] + .1, slide, .05)
for k_ in ("i2", "i3", "i4", "i5"): add(G[k_]["s"] - .22, slide, .045)
x = np.interp(t, np.arange(len(v)) / SR, v); mix = x + mu + rain + fx; sf.write(R / "public/mix.wav", np.stack([mix, mix], 1), F, subtype="PCM_16")
def under(ids): z = np.concatenate([(mu + rain)[int(g["s"] * F):int(g["e"] * F)] for g in TL["segs"] if ids(g["shot"])]); return db(z)
print("voice %.1f | bed in story %.1f | bed while teaching %.1f | peak %.2f" % (vo, under(story), under(lambda i: i.startswith("p:")), np.abs(mix).max()))
