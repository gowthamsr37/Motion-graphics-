#!/bin/bash
# stills at the given frames, two browsers at once -> out/sheet.png
cd "$(dirname "$0")/.."; npx tsc --noEmit -p . | head; npx remotion bundle src/index.ts --out-dir "$PWD/out/bundle" 2>&1 | grep -iE "error"; rm -rf out/check; F=("$@"); N=$(( (${#F[@]}+1)/2 )); for j in 0 1; do G=("${F[@]:$((j*N)):$N}"); [ ${#G[@]} -gt 0 ] && COMP=${COMP:-Reel2} SCALE=${SCALE:-0.45} BROWSER=$(cat ../sql-puzzle-avg-null/out/B) node scripts/stills.mjs out/bundle out/check "${G[@]}" 2>&1 | grep -iE "error|shader" & done; wait
python3 -c "
import glob
from PIL import Image
L=sorted(glob.glob('out/check/*.png')); im=[Image.open(p).convert('RGB') for p in L]; w,h=im[0].size; S=Image.new('RGB',(w*2+6,(h+6)*((len(im)+1)//2)))
for i,m in enumerate(im): S.paste(m,(i%2*(w+6),i//2*(h+6)))
S.save('out/sheet.png'); print(L)"
