"""Subtitles from the on-screen captions + chapter times."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent; T = json.load(open(R / "src/timeline.json")); f = lambda t: "%02d:%02d:%02d,%03d" % (t // 3600, t % 3600 // 60, t % 60, round(t % 1 * 1000) % 1000); C = T["caps"]; o = []
for i, c in enumerate(C):
    e = min(c["e"] + .2, C[i + 1]["s"] - .01) if i + 1 < len(C) else c["e"] + .2; o.append(f"{i+1}\n{f(c['s'])} --> {f(e)}\n{'' if c['who']=='n' else c['who'].title()+': '}{' '.join(w['w'] for w in c['words'])}\n")
open(R / "out/Ep02_Subtitles.srt", "w").write("\n".join(o)); a = {s["id"]: s["a"] for s in reversed(T["shots"])}
for n, k in [("Three payments while she sleeps", "kate"), ("The case: 520 stolen payments", "amy"), ("Negative amounts: strange, not wrong", "p:neg"), ("Trap 1: New York looks guilty", "point"), ("Theft rate, the right way to compare", "b:rate"), ("Trap 2: is it the old people?", "tim"), ("Clue 1: night", "p:hcount"), ("Clue 2: greedy", "sam5"), ("Clue 3: fast", "phones4"), ("Clue 4: strange phone", "eyes3"), ("Why not block every night payment?", "point2"), ("Count the clues", "sam6"), ("Meet the thief", "w:all"), ("The 4-question checklist", "desk"), ("Your turn", "p:home")]: print("%d:%02d %s" % (a[k] // 60, a[k] % 60, n))
print(len(C), "captions")
