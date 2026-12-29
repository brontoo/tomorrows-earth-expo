#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -f "$tmp"/{cross,sound.wav,band.mp4,ascent.rgb}; rmdir "$tmp"' EXIT
convert ../art/ascent.png -crop 1672x940+0+0 +repage -depth 8 "rgb:$tmp/ascent.rgb"
g++ -O3 -ffast-math -march=native -fopenmp crossing.cpp -o "$tmp/cross"
OMP_NUM_THREADS=4 "$tmp/cross" < "$tmp/ascent.rgb" | ffmpeg -loglevel error -f rawvideo -pixel_format rgb24 -framerate 25 -video_size 1672x352 -i - -vf 'scale=1444:304:flags=lanczos:out_color_matrix=bt709,format=yuv420p' -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -crf 20 -g 50 -threads 3 -preset fast "$tmp/band.mp4"
python3 weather.py "$tmp/sound.wav" --crossing
ffmpeg -loglevel error -i "$tmp/band.mp4" -i "$tmp/sound.wav" -c:v copy -c:a aac -b:a 160k -movflags +faststart -y ../surge.mp4
