cd /tmp/claude-0/s/225899765348/scratchpad/sl; F=slicetown-reel-17s.mp4
ls seg_*.mkv | sed "s/^/file '/;s/$/'/" > l.txt
G=$(ffmpeg -hide_banner -nostats -i mix.wav -af ebur128=framelog=quiet -f null - 2>&1 | awk '/I:/{print -13.5-$2}')
ffmpeg -v error -y -f concat -safe 0 -i l.txt -i mix.wav -af "volume=${G}dB,alimiter=limit=0.8:level=false:attack=2:release=60,aresample=48000" -c:v libx264 -preset medium -crf 18 -profile:v high -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -r 30 -c:a aac -b:a 256k -t 17 -movflags +faststart $F
ffprobe -v error -count_frames -show_entries stream=codec_name,width,height,nb_read_frames:format=size,duration -of compact $F & ffmpeg -hide_banner -nostats -i $F -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I: |Peak:" &
ffmpeg -v error -y -i $F -vf "fps=4,scale=180:-1,tile=14x5" -frames:v 1 q1.png &
ffmpeg -v error -y -i $F -vf "fps=10,crop=1080:120:0:1800,scale=300:-1,tile=8x22" -frames:v 1 q2.png & wait
