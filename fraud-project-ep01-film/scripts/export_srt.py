"""Subtitles from the on-screen captions + chapter times."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent; T = json.load(open(R / "src/timeline.json")); f = lambda t: "%02d:%02d:%02d,%03d" % (t // 3600, t % 3600 // 60, t % 60, round(t % 1 * 1000) % 1000); C = T["caps"]; o = []
for i, c in enumerate(C):
    e = min(c["e"] + .2, C[i + 1]["s"] - .01) if i + 1 < len(C) else c["e"] + .2; o.append(f"{i+1}\n{f(c['s'])} --> {f(e)}\n{'' if c['who']=='n' else c['who'].title()+': '}{' '.join(w['w'] for w in c['words'])}\n")
open(R / "out/Ep01_Subtitles.srt", "w").write("\n".join(o)); a = {s["id"]: s["a"] for s in reversed(T["shots"])}
for n, k in [("One file, three answers", "city"), ("The bank hands over the case", "amy"), ("First look at the file", "work"), ("Clue 1: wrong types", "clue1"), ("Clue 2: duplicates", "clue2"), ("Clue 3: missing values", "clue3"), ("Clue 4: impossible values", "clue4"), ("The real number", "p:fall"), ("The 4-question checklist", "desk"), ("Your turn", "work2")]: print("%d:%02d %s" % (a[k] // 60, a[k] % 60, n))
print(len(C), "captions")
