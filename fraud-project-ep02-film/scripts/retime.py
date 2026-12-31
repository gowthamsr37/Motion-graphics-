"""Rebuild the shot list in src/timeline.json from scripts/script.py (after moving a line to another shot; the voice stays the same)."""
import json, pathlib
from script import L
R = pathlib.Path(__file__).resolve().parent.parent; T = json.load(open(R / "src/timeline.json")); sh = []; S = {q[0]: q[1] for q in L}
for g in T["segs"]:
    g["shot"] = S[g["key"]]
    if not sh or sh[-1]["id"] != g["shot"]: sh.append(dict(id=g["shot"], a=0 if not sh else round(g["s"] - .28, 3)))
for i, s in enumerate(sh): s["b"] = sh[i + 1]["a"] if i + 1 < len(sh) else T["total"]
assert len({s["id"] for s in sh}) == len(sh), "a shot id is used twice"
T["shots"] = sh; json.dump(T, open(R / "src/timeline.json", "w"), separators=(",", ":")); print(len(sh), "shots;", max((round(s["b"] - s["a"], 1), s["id"]) for s in sh), "longest")
