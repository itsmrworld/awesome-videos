#!/bin/bash
# Renders the film in 60 s segments (resumable) and joins them.
cd "$(dirname "$0")/../film"
OUT=../out/seg
S=(0 60 120 180 240); E=(60 120 180 240 292.32)
for i in 0 1 2 3 4; do
  f=$OUT/seg$i.mp4
  [ -s "$f" ] && continue
  npx hyperframes render --quality looks --start ${S[$i]} --end ${E[$i]} -o $f > $OUT/seg$i.log 2>&1 || { echo "seg$i failed"; exit 1; }
done
cd $OUT && printf "file 'seg%s.mp4'\n" 0 1 2 3 4 > list.txt && ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy ../rainy-tea-shop_v1.mp4 && echo DONE
