cd /tmp/claude-0/s/225899765348/scratchpad/k2; rm -f seg_*.mkv
for r in "0 250" "250 480" "480 740" "740 1020"; do node render.js seg $r & done; wait
ls seg_*.mkv | sed "s/^/file '/;s/$/'/" > l.txt
G=$(ffmpeg -hide_banner -nostats -i mix.wav -af ebur128=framelog=quiet -f null - 2>&1 | awk '/I:/{print -13.5-$2}')
ffmpeg -v error -y -f concat -safe 0 -i l.txt -i mix.wav -af "volume=${G}dB,alimiter=limit=0.84:level=false:attack=2:release=60,aresample=48000" -c:v libx264 -preset slow -crf 19 -profile:v high -vf "noise=alls=3:allf=t,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -r 30 -c:a aac -b:a 256k -t 34 -movflags +faststart kringle-promo-34s.mp4
F=kringle-promo-34s.mp4
ffprobe -v error -count_frames -show_entries stream=codec_name,width,height,nb_read_frames:format=size,duration -of compact $F; ffmpeg -hide_banner -nostats -i $F -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I: |Peak:"
ffmpeg -v error -y -i $F -vf "fps=2,scale=180:-1,tile=14x5" -frames:v 1 q1.png &
ffmpeg -v error -y -i $F -vf "select='between(n,96,113)+between(n,212,247)+between(n,334,351)+between(n,390,407)',scale=150:-1,tile=18x5" -frames:v 1 q2.png &
ffmpeg -v error -y -i $F -vf "select='between(n,616,651)+between(n,664,699)+between(n,784,801)+between(n,886,903)+between(n,900,935)',scale=150:-1,tile=18x8" -frames:v 1 q3.png & wait
