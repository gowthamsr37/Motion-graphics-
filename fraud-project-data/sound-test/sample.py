"""Voice + music test for the new Episode 1: natural voices (no pitch or robot effects), numbers written as words,
soft music at one constant low level, and no music at all while the team teaches. Usage: python sample.py <models dir>"""
import sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M = sys.argv[1]; tts = Kokoro(M + "/kokoro/model.onnx", M + "/kokoro/voices.npz"); SR = 24000; R = np.random.default_rng(4)
L = [("n", "How much money did this bank lose to fraud last month?", .55), ("n", "Finance says, about two point two million dollars.", .35), ("n", "The fraud team says, one point four million.", .35),
     ("n", "And Mia's code says, eight hundred and forty thousand.", .6), ("n", "Same file. Three different answers. And the CEO wants one, by five o'clock.", .8),
     ("amy", "Sam, I can't walk into that meeting with three numbers. Which one is right?", .4), ("sam", "Honestly, Amy? Probably none of them. Send us the file.", 1.3),
     ("mia", "Sam, some amounts are missing. I'll just fill them with the average.", .35), ("sam", "Okay. What's the average?", .3), ("mia", "About a hundred and thirty dollars.", .45),
     ("sam", "So you're telling the bank that somebody spent a hundred and thirty dollars. Did they?", .7), ("mia", "Um, I have no idea.", .45), ("sam", "Then don't make it up. Go and ask Ben why it's missing.", .8)]
SPEED = dict(n=.97, amy=.96, sam=.98, mia=1.02); TEACH = 7
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
def music(d):  # warm pads and a few soft keys, no drums
    n = int(d * SR); t = np.arange(n) / SR; y = np.zeros(n); hz = lambda m: 440 * 2 ** ((m - 69) / 12); bar = 3.2
    for b in range(int(d / bar) + 1):
        for m in [(50, 57, 62, 65), (46, 53, 62, 65), (41, 53, 60, 65), (48, 55, 60, 64)][b % 4]:
            u = t - b * bar; e = np.clip(u / .9, 0, 1) * np.clip((bar + .9 - u) / .9, 0, 1); y += .16 * e * (np.sin(2 * np.pi * hz(m) * t) + .3 * np.sin(2 * np.pi * hz(m) * 1.003 * t))
        for k, m in enumerate([(74, 77, 81), (74, 77, 82), (72, 77, 81), (72, 76, 79)][b % 4]):
            u = t - b * bar - k * .8; y += np.where(u > 0, .10 * np.sin(2 * np.pi * hz(m) * u) * np.exp(-np.maximum(u, 0) * 2.6) * np.clip(u * 60, 0, 1), 0)
    return y
for tag, male in (("A", "am_michael"), ("B", "am_puck")):
    out, cur, cut = [np.zeros(int(.5 * SR))], .5, 0
    for i, (w, text, p) in enumerate(L):
        if i == TEACH: cut = cur
        a, _ = tts.create(text, voice=male if w == "sam" else "af_heart", speed=SPEED[w], lang="en-us"); a = np.asarray(a, float); ix = np.where(np.abs(a) > .01)[0]; a = a[max(0, ix[0] - 900):ix[-1] + 1800]
        a *= .085 / np.sqrt(np.mean(a[np.abs(a) > .02] ** 2)); out += [a, np.zeros(int(p * SR))]; cur += len(a) / SR + p
    v = np.concatenate(out); mu = music(len(v) / SR); t = np.arange(len(v)) / SR; sp = v[np.abs(v) > .01]
    mu *= 10 ** ((db(v[:int(cut * SR)]) - 22 - db(mu[SR:int((cut - 2) * SR)])) / 20) * np.clip(t / .8, 0, 1) * np.clip((cut - .2 - t) / 1.0, 0, 1)
    win = lambda x: [db(x[i:i + SR // 2]) for i in range(SR, int((cut - 1.5) * SR), SR // 2)]
    print(tag, male, "length %.1fs" % (len(v) / SR), "music starts fading %.1fs" % (cut - 1.2), "voice %.1f dB, music avg %.1f, loudest half second %.1f" % (db(v[:int(cut * SR)]), db(mu[SR:int((cut - 2) * SR)]), max(win(mu))))
    sf.write(f"out/test_{tag}.wav", v + mu, SR); sf.write(f"out/voice_{tag}.wav", v, SR)
