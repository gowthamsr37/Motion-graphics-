#!/usr/bin/env bash
# render frame ranges as independent pieces, 2 at a time, with retries. usage: pieces.sh <dir> a-b a-b ...
set -uo pipefail; cd "$(dirname "$0")/.."; export D=out/$1; shift; mkdir -p $D; export B=$(cat ../sql-puzzle-avg-null/out/B)
piece() { [ -s $D/$1.mp4 ] && exit 0; for try in 1 2 3; do timeout -k 5 900 npx remotion render ${BUNDLE:-out/bundle} Ep2 $D/tmp_$1.mp4 --codec h264 --crf 17 --scale 2 --jpeg-quality 93 --muted --frames=$1 --concurrency 2 --overwrite --browser-executable=$B > $D/$1.log 2>&1 && mv $D/tmp_$1.mp4 $D/$1.mp4 && { echo "done $1"; exit 0; }; echo "retry $1"; done; echo "FAILED $1"; exit 1; }
export -f piece; printf '%s\n' "$@" | xargs -P 2 -I{} bash -c 'piece {}'
