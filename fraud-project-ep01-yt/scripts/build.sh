#!/usr/bin/env bash
# Rebuild everything: score + SFX, bundle, render, thumbnail still, then master to -14 LUFS for YouTube.
# Usage: BROWSER=/path/to/chrome-headless-shell bash scripts/build.sh
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
B=${BROWSER:+--browser-executable=$BROWSER}
npx tsc --noEmit -p .
node scripts/gen-toy-audio.mjs > /dev/null
rm -rf out/bundle && npx remotion bundle src/index.ts --out-dir out/bundle | tail -1
npx remotion render out/bundle Film out/raw.mp4 --codec h264 --crf 18 --concurrency 4 --overwrite $B > out/render.log 2>&1
npx remotion still out/bundle Thumb out/Fraud_Detector_Ep01_YouTube_Thumbnail.png --scale 1 --overwrite $B | tail -1
# static gain, then a limiter at 192 kHz so inter-sample peaks stay under -1 dBTP after AAC
# (ffmpeg's default AAC tools add a loud click here and there, so they are off)
V=out/Fraud_Detector_Ep01_YouTube.mp4
I=$(ffmpeg -hide_banner -i out/raw.mp4 -af ebur128 -vn -f null - 2>&1 | awk '/^ +I:/{print $2}' | tail -1)
G=$(python3 -c "print(-13.0 - ($I))")  # the limiter takes about 1 dB back
ffmpeg -v error -y -i out/raw.mp4 -c:v copy -af "volume=${G}dB,aresample=192000,alimiter=limit=0.66:level=false:attack=5:release=60,aresample=48000" -ac 2 -c:a aac -aac_coder fast -aac_tns 0 -aac_pns 0 -aac_is 0 -aac_ms 0 -b:a 320k -movflags +faststart $V
python3 scripts/export-srt.py
ffmpeg -hide_banner -i $V -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "^\s+(I|Peak):"
