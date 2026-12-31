#!/bin/bash
# stills at the given frames (3 browsers at once), or at 75% of every spoken line when no frames are given -> out/s*.png (12 per sheet)
cd "$(dirname "$0")/.."; npx tsc --noEmit -p . | head; npx remotion bundle src/index.ts --out-dir out/bundle 2>&1 | grep -iE "error" ; B=${BROWSER:-$(cat ../sql-puzzle-avg-null/out/B)}; rm -rf out/check; rm -f out/s[0-9]*.png
F=("$@"); [ ${#F[@]} = 0 ] && F=($(python3 -c "
import json;[print(round((s['vo']['at']+g['s']+${P:-0.8}*(g['e']-g['s']))*30)) for s in json.load(open('src/timeline.json'))['scenes'] for g in s['vo']['segments']]"))
N=$(( (${#F[@]}+2)/3 )); for j in 0 1 2; do G=("${F[@]:$((j*N)):$N}"); [ ${#G[@]} -gt 0 ] && COMP=Film SCALE=${SCALE:-0.36} BROWSER=$B node scripts/stills.mjs out/bundle out/check "${G[@]}" 2>&1 | grep -iE "error|no line|no \"" & done; wait
python3 - <<'PY'
import glob, os
from PIL import Image, ImageDraw
L = sorted(glob.glob("out/check/*.png"), key=lambda p: int(os.path.basename(p)[1:-4]))
for i in range(0, len(L), 12):
    ims = [Image.open(p).convert("RGB") for p in L[i:i+12]]; w, h = ims[0].size; S = Image.new("RGB", (w*3+8, (h+4)*4))
    for j, m in enumerate(ims): ImageDraw.Draw(m).text((6, h-16), os.path.basename(L[i+j]), fill="yellow"); S.paste(m, (j%3*(w+4), j//3*(h+4)))
    S.save(f"out/s{i//12}.png")
print(len(L), "stills")
PY
