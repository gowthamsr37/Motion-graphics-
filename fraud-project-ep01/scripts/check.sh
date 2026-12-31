#!/bin/bash
# stills at the given frames (3 at a time) -> contact sheets out/s*.png, 8 per sheet
cd "$(dirname "$0")/.."; npx tsc --noEmit -p . | head; npx remotion bundle src/index.ts --out-dir out/bundle >/dev/null 2>&1
B=${BROWSER:-$(cat ../sql-puzzle-avg-null/out/B)}; rm -rf out/check out/s[0-9]*.png; F=("$@"); N=$(( (${#F[@]}+2)/3 ))
for j in 0 1 2; do G=("${F[@]:$((j*N)):$N}"); [ ${#G[@]} -gt 0 ] && COMP=${COMP:-FraudEp01} SCALE=${SCALE:-0.42} BROWSER=$B node scripts/stills.mjs out/bundle out/check "${G[@]}" 2>&1 | grep -iE "error" & done; wait
L=($(ls out/check/*.png | sort -V)); for ((i=0;i<${#L[@]};i+=8)); do python3 scripts/sheet.py out/s$((i/8)).png "${L[@]:$i:8}"; done; echo "${#L[@]} stills"
