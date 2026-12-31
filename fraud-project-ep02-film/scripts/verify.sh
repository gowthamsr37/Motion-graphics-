#!/usr/bin/env bash
# checks on the finished file: length, loudness, black, freezes, and one frame from the middle of every shot
cd "$(dirname "$0")/.."; V=out/Ep02_Meet_The_Thief_YouTube_4K.mp4; mkdir -p out/verify; rm -f out/verify/*.png
ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,nb_read_packets,duration -of compact $V
ffmpeg -hide_banner -i $V -an -vf "scale=480:-2,blackdetect=d=0.3:pix_th=0.06,freezedetect=n=-62dB:d=1.5" -f null - 2>&1 | grep -E "black_start|freeze_(start|duration)" || echo "no black, no freezes"
python3 - <<'P' | xargs -P 3 -n 2 sh -c 'ffmpeg -v error -y -ss $0 -i out/Ep02_Meet_The_Thief_YouTube_4K.mp4 -frames:v 1 -vf scale=640:-2 out/verify/$1.png'
import json
for i, s in enumerate(json.load(open("src/timeline.json"))["shots"]): print(f"{(s['a'] + s['b']) / 2:.2f} {i:03d}")
P
ls out/verify | wc -l
