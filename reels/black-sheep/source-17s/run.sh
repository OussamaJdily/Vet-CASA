cd "$(dirname "$0")"; for n in $(seq 0 34 1019); do echo $n $((n+34)); done | xargs -P 4 -L1 node render.js film f
for n in $(seq 0 34 1019); do printf "file seg_film_%04d.mkv\n" $n; done > sl.txt
ffmpeg -v error -y -f concat -safe 0 -i sl.txt -i m.wav -af "loudnorm=I=-14:TP=-2:LRA=11,aresample=192000,alimiter=limit=0.55:attack=2:release=60:level=false,aresample=48000" -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -crf 18 -preset medium -r 60 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 320k -t 17 -movflags +faststart final.mp4
