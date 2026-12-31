#!/usr/bin/env bash
# join the pieces, add the sound at about -14.5 LUFS, make the YouTube file and a small phone copy
set -euo pipefail; cd "$(dirname "$0")/.."
for r in $(cat out/ranges.txt); do [ -s out/full/$r.mp4 ] || { echo "missing $r"; exit 1; }; echo "file '$PWD/out/full/$r.mp4'"; done > out/full/list.txt
ffmpeg -v error -y -f concat -safe 0 -i out/full/list.txt -c copy out/raw.mp4
I=$(ffmpeg -hide_banner -i public/mix.wav -af ebur128 -f null - 2>&1 | awk '/^ +I:/{print $2}' | tail -1); G=$(python3 -c "print(-14.5-($I))")
ffmpeg -v error -y -i out/raw.mp4 -i public/mix.wav -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,aresample=192000,alimiter=limit=0.7:level=false:attack=5:release=60,aresample=48000" -c:a aac -aac_coder fast -aac_tns 0 -aac_pns 0 -aac_is 0 -aac_ms 0 -b:a 320k -shortest -movflags +faststart out/Ep01_The_Data_Is_Lying_YouTube.mp4
ffmpeg -hide_banner -i out/Ep01_The_Data_Is_Lying_YouTube.mp4 -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "^\s+(I|Peak):"
