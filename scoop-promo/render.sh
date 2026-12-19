#!/usr/bin/env bash
# Chunked render (keeps browser memory bounded) + one audio pass, then join.
# usage: ./render.sh out/scoop-promo.mp4 [props.json]
set -euo pipefail
OUT=${1:-out/scoop-promo.mp4}
PROPS=${2:-}
P=(); [ -n "$PROPS" ] && P=(--props="$PROPS")
TMP=out/.chunks; rm -rf $TMP; mkdir -p $TMP
TOTAL=1495; STEP=300
i=0
for ((s=0; s<TOTAL; s+=STEP)); do
  e=$((s+STEP-1)); [ $e -ge $TOTAL ] && e=$((TOTAL-1))
  npx remotion render src/index.ts ScoopPromo $TMP/c$i.mov --frames=$s-$e --codec=prores --prores-profile=hq --muted \
    --concurrency=2 --timeout=60000 "${P[@]}" --log=error
  echo "file 'c$i.mov'" >> $TMP/list.txt; i=$((i+1))
done
npx remotion render src/index.ts ScoopPromo $TMP/audio.wav --codec=wav --concurrency=2 "${P[@]}" --log=error
./master.sh $TMP/audio.wav $TMP/master.wav
ffmpeg -y -loglevel error -f concat -safe 0 -i $TMP/list.txt -i $TMP/master.wav \
  -map 0:v -map 1:a -c:v libx264 -preset slow -crf 15 -pix_fmt yuv420p -profile:v high -tune film \
  -c:a aac -b:a 320k -ar 48000 -movflags +faststart -shortest "$OUT"
rm -rf $TMP
echo "wrote $OUT"
