#!/usr/bin/env bash
# follow the render: turn every finished piece into H.265 (small enough to send, still 4K), at low priority
cd "$(dirname "$0")/.."; mkdir -p out/enc
for r in $(cat out/ranges.txt); do [ -s out/enc/$r.mp4 ] && continue
  until [ -s out/full/$r.mp4 ]; do sleep 5; grep -q "FAILED $r" out/render.log && { echo "no piece $r"; continue 2; }; done
  nice -n 15 ffmpeg -v error -y -i out/full/$r.mp4 -c:v libx265 -preset veryfast -crf 19 -x265-params log-level=error:open-gop=0:keyint=60 -tag:v hvc1 -pix_fmt yuv420p out/enc/tmp.mp4 && mv out/enc/tmp.mp4 out/enc/$r.mp4
done; ls out/enc/*.mp4 | wc -l; du -sh out/enc
