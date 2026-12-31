#!/usr/bin/env bash
# render the test and master it to about -14.5 LUFS
set -euo pipefail
cd "$(dirname "$0")/.."; B=$(cat ../sql-puzzle-avg-null/out/B); npx tsc --noEmit -p .; npx remotion bundle src/index.ts --out-dir "$PWD/out/bundle" > /dev/null 2>&1
# software 3D is slow and can crash the browser: render 8 independent pieces, 2 at a time, retry a piece if it fails
N=$(python3 -c "import json;print(round(json.load(open('src/timeline.json'))['total']*30))"); rm -rf out/part; mkdir -p out/part; export B N
piece() { a=$(( $1 * N / 8 )); b=$(( ($1 + 1) * N / 8 - 1 )); for try in 1 2 3; do timeout -k 5 300 npx remotion render out/bundle Test out/part/$1.mp4 --codec h264 --crf 17 --muted --frames=$a-$b --concurrency 2 --overwrite --browser-executable=$B > out/part/$1.log 2>&1 && { echo "piece $1 done"; return 0; }; echo "piece $1 retry"; done; return 1; }
export -f piece; seq 0 7 | xargs -P 2 -I{} bash -c 'piece {}'
for i in $(seq 0 7); do echo "file '$PWD/out/part/$i.mp4'"; done > out/part/list.txt; ffmpeg -v error -y -f concat -safe 0 -i out/part/list.txt -c copy out/raw.mp4
I=$(ffmpeg -hide_banner -i public/mix.wav -af ebur128 -f null - 2>&1 | awk '/^ +I:/{print $2}' | tail -1); G=$(python3 -c "print(-14.5-($I))")
ffmpeg -v error -y -i out/raw.mp4 -i public/mix.wav -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,aresample=192000,alimiter=limit=0.7:level=false:attack=5:release=60,aresample=48000" -c:a aac -aac_coder fast -aac_tns 0 -aac_pns 0 -aac_is 0 -aac_ms 0 -b:a 320k -shortest -movflags +faststart out/Fraud_Film_Look_Test.mp4
ffmpeg -hide_banner -i out/Fraud_Film_Look_Test.mp4 -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "^\s+(I|Peak):"
