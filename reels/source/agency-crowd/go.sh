cd /tmp/claude-0/s/225899765348/scratchpad/v7; F=$1; D=$2; N=$((D*30))
for a in $(seq 0 60 $((N-1))); do z=$((a+60)); [ $z -gt $N ]&&z=$N; echo $F $a $z; done | xargs -P 4 -L1 sh -c 'node render.js $0 seg $1 $2; echo ok $1'
ls ${F}_seg_*.mkv | sed "s/.*/file '&'/" > $F.txt
ffmpeg -v error -y -f concat -safe 0 -i $F.txt -i $F.wav -t $D -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -af "volume=-2dB,alimiter=limit=0.79:level=0:attack=2:release=60" -c:v libx264 -preset medium -crf 15 -maxrate 22M -bufsize 30M -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -r 30 -c:a aac -b:a 256k -ar 48000 -movflags +faststart $F.mp4; echo FINISHED $F
