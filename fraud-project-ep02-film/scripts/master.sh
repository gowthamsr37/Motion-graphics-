#!/usr/bin/env bash
# join the H.265 pieces, add the sound at about -14.5 LUFS
set -euo pipefail; cd "$(dirname "$0")/.."; O=out/Ep02_Meet_The_Thief_YouTube_4K.mp4
for r in $(cat out/ranges.txt); do [ -s out/enc/$r.mp4 ] || { echo "missing $r"; exit 1; }; echo "file '$PWD/out/enc/$r.mp4'"; done > out/enc/list.txt
I=$(ffmpeg -hide_banner -i public/mix.wav -af ebur128 -f null - 2>&1 | awk '/^ +I:/{print $2}' | tail -1); G=$(python3 -c "print(-14.5-($I))")
ffmpeg -v error -y -f concat -safe 0 -i out/enc/list.txt -i public/mix.wav -map 0:v -map 1:a -c:v copy -tag:v hvc1 -af "volume=${G}dB,aresample=192000,alimiter=limit=0.7:level=false:attack=5:release=60,aresample=48000" -c:a aac -aac_coder fast -aac_tns 0 -aac_pns 0 -aac_is 0 -aac_ms 0 -b:a 320k -shortest -movflags +faststart $O
ffmpeg -hide_banner -i $O -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "^\s+(I|Peak):"; ls -la $O
