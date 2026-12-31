"""Change pauses in the finished voice track without making the voice again: reads the new pauses from script.py."""
import json, pathlib, numpy as np, soundfile as sf
from script import L
R = pathlib.Path(__file__).resolve().parent.parent; T = json.load(open(R / "src/timeline.json")); v, SR = sf.read(R / "public/voice.wav", dtype="float32"); S = T["segs"]; out = [v[:int(round(S[0]["s"] * SR))]]; cur = S[0]["s"]; cap = {id(c): None for c in T["caps"]}; mv = []
for i, (g, q) in enumerate(zip(S, L)):
    a, b = int(round(g["s"] * SR)), int(round(g["e"] * SR)); d = cur - g["s"]; mv.append((g["s"], g["e"], d)); out += [v[a:b], np.zeros(int(q[4] * SR), np.float32)]; cur += g["e"] - g["s"] + q[4]
sh = lambda x: round(x + next((d for s, e, d in reversed(mv) if x >= s - .01), 0), 3)
for c in T["caps"]: c.update(s=sh(c["s"]), e=sh(c["e"] - .02) + .02); [w.update(s=sh(w["s"]), e=sh(w["e"])) for w in c["words"]]
for g in S: [w.update(s=sh(w["s"]), e=sh(w["e"])) for w in g["words"]]; g.update(e=sh(g["e"] - .01) + .01, s=sh(g["s"]))
T["total"] = round(cur, 3); sf.write(R / "public/voice.wav", np.concatenate(out), SR); json.dump(T, open(R / "src/timeline.json", "w"), separators=(",", ":")); print("total", T["total"])
