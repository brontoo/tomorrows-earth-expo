#!/bin/bash
# Run in the source directory after creating the frames and PCM files.
set -euo pipefail
dest=${1:-.}
mkdir -p "$dest"
ffmpeg -v error -y -f f32le -ar 32000 -ac 2 -i suite.pcm -af 'volume=6dB,aresample=44100' -c:a libmp3lame -b:a 224k -metadata title="Tidal Light" -metadata album="Troubled Waters • Mangrove Guardians" -metadata genre=Soundtrack "$dest/Tidal-Light.mp3"
test -f sequence/0863.jpg
ffmpeg -v error -y -framerate 24 -i sequence/%04d.jpg -f f32le -ar 32000 -ac 2 -i film.pcm -vf 'fade=in:d=0.36,fade=out:st=35.11:d=0.87,format=yuv420p' -af 'volume=6dB,aresample=48000' -c:v libx264 -preset fast -crf 18 -threads 3 -c:a aac -b:a 192k -metadata title="Troubled Waters • Tidal Light" -movflags +faststart "$dest/Tidal-Light-Gameplay.mp4"
