cd /tmp/claude-0/s/225899765348/scratchpad/kr
ls seg_*.mkv | sed "s/^/file '/;s/$/'/" > l.txt
ffmpeg -v error -y -f concat -safe 0 -i l.txt -i mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=7,aresample=48000" -c:v libx264 -preset slow -crf 17 -profile:v high -vf "noise=alls=2:allf=t,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -r 30 -c:a aac -b:a 256k -t 17 -movflags +faststart kringle-reel-17s.mp4
# final trim: ffmpeg -i kringle-reel-17s.mp4 -c:v copy -af volume=-1.2dB (to -14 LUFS)
