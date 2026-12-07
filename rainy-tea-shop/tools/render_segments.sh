#!/bin/bash
# Renders the film in 30 s segments (resumable: finished segments are skipped) and joins them.
cd "$(dirname "$0")/../film"
OUT=../out/seg; mkdir -p $OUT
N=10
for i in $(seq 0 $((N-1))); do
  f=$OUT/seg$i.mp4; [ -s "$f" ] && continue
  s=$((i*30)); e=$(( (i+1)*30 )); [ $i -eq $((N-1)) ] && e=292.32
  npx hyperframes render --quality looks --start $s --end $e -o $f > $OUT/seg$i.log 2>&1 || { echo "seg$i failed"; exit 1; }
done
cd $OUT && for i in $(seq 0 $((N-1))); do echo "file 'seg$i.mp4'"; done > list.txt && ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy ../rainy-tea-shop_v1.mp4 && echo DONE
