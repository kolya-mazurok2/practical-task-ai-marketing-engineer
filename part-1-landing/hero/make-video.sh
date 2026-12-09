#!/bin/bash
# Builds hero-languages.mp4 and .webm from the 5 frames: 3 s per language, 0.6 s crossfade, ends on English so it loops.
set -e
cd "$(dirname "$0")"
T=$(mktemp -d)
for l in en es fr de ja; do
  ffmpeg -loglevel error -y -f lavfi -i color=c=0xfff0e7:s=720x1056 -i frames/hero-$l.png \
    -filter_complex "[0][1]overlay=shortest=1" -frames:v 1 "$T/flat-$l.png"
done
IN=()
for l in en es fr de ja en; do IN+=(-loop 1 -framerate 30 -t 3.6 -i "$T/flat-$l.png"); done
FC="[0][1]xfade=transition=fade:duration=0.6:offset=3.0[a1];[a1][2]xfade=transition=fade:duration=0.6:offset=6.0[a2];[a2][3]xfade=transition=fade:duration=0.6:offset=9.0[a3];[a3][4]xfade=transition=fade:duration=0.6:offset=12.0[a4];[a4][5]xfade=transition=fade:duration=0.6:offset=15.0,format=yuv420p[v]"
mkdir -p video
ffmpeg -loglevel error -y "${IN[@]}" -filter_complex "$FC" -map "[v]" -c:v libx264 -crf 23 -preset slow -movflags +faststart -an video/hero-languages.mp4
ffmpeg -loglevel error -y -i video/hero-languages.mp4 -c:v libvpx-vp9 -crf 36 -b:v 0 -row-mt 1 -an video/hero-languages.webm
rm -rf "$T"
