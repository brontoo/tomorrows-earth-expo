#!/usr/bin/env bash
set -euo pipefail
# Run from the render folder. Keep temporary raw frames out of the project.
d=$(mktemp -d)
trap 'rm -f "$d"/{river,wadi.rgb,mix.wav,motion.mp4}; rmdir "$d"' EXIT
convert ../art/wadi.png -depth 8 "rgb:$d/wadi.rgb"
g++ -O3 -fopenmp -ffast-math -march=native wadi.cpp -o "$d/river"
OMP_NUM_THREADS=4 "$d/river" < "$d/wadi.rgb" | ffmpeg -loglevel error -f rawvideo -pixel_format rgb24 -framerate 24 -video_size 1672x940 -i - -filter:v 'scale=1664:936:flags=lanczos:out_color_matrix=bt709,format=yuv420p' -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -crf 16 -threads 4 -preset veryfast -y "$d/motion.mp4"
python3 weather.py "$d/mix.wav"
ffmpeg -loglevel error -i "$d/motion.mp4" -i "$d/mix.wav" -c:v copy -c:a aac -b:a 192k -movflags +faststart -y ../wadi.mp4
