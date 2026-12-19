#!/usr/bin/env bash
# Audio master. One fixed gain for both mixes (measured on the BGM mix: -16.6 -> -14 LUFS)
# so SFX keep the same level in the no-BGM version, then a brick-wall limiter at -1.5 dBTP.
# usage: ./master.sh in.wav out.wav
set -euo pipefail
ffmpeg -y -loglevel error -i "$1" -af "volume=2.6dB,alimiter=limit=0.84:attack=1:release=60:level=false" -ar 48000 "$2"
