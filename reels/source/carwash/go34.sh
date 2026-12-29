cd /tmp/claude-0/s/225899765348/scratchpad/v4
for a in $(seq 0 60 960); do echo x $a $((a+60)); done | xargs -P $(nproc) -L1 sh -c 'node render.js $0 seg $1 $2; echo ok $1'
ls x_seg_*.mkv | sed "s/.*/file '&'/" > x.txt
ffmpeg -v error -y -f concat -safe 0 -i x.txt -i x.wav -t 34 -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -af "volume='if(lt(t,7.2),1.3,1)':eval=frame,volume=-2dB,alimiter=limit=0.79:level=0:attack=2:release=60" -c:v libx264 -preset medium -crf 15 -maxrate 22M -bufsize 30M -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -r 30 -c:a aac -b:a 256k -ar 48000 -movflags +faststart x.mp4; echo FINISHED
