#!/usr/bin/env bash
# Audio master: measured gain to -14 LUFS integrated (social/streaming target),
# then a brick-wall limiter at -2.1 dBFS so the AAC encode stays under -1 dBTP.
# usage: ./master.sh in.wav out.wav
set -euo pipefail
I=$(ffmpeg -hide_banner -i "$1" -af ebur128 -f null - 2>&1 | grep -E '^\s+I:' | tail -1 | awk '{print $2}')
G=$(python3 -c "print(round(-14-($I),2))")
ffmpeg -y -loglevel error -i "$1" -af "volume=${G}dB,alimiter=limit=0.785:attack=1:release=60:level=false" -ar 48000 "$2"
