cd "$(dirname "$0")"
(for a in ${ONLY:-$(seq 0 34 1019 | sed 's/^/f17:/'; seq 0 34 2039 | sed 's/^/f34:/')}; do echo "${a%:*} ${a#*:} 34"; done) | xargs -P 4 -L1 sh -c 'node render.js $0 f $1 $(($1+$2))'
fin(){ n=$1; seq 0 34 $((n*60-1)) | awk -v n=$n '{printf "file seg_f%d_%04d.mkv\n",n,$1}' > sl$n.txt
ffmpeg -v error -y -f concat -safe 0 -i sl$n.txt -i h$n.wav -af "loudnorm=I=-14:TP=-2:LRA=11,aresample=192000,alimiter=limit=0.55:attack=2:release=60:level=false,aresample=48000" -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -crf 15 -preset medium -r 60 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 320k -t $n -movflags +faststart final$n.mp4
ffprobe -v error -count_frames -show_entries stream=codec_type,width,height,r_frame_rate,nb_read_frames,duration -of csv=p=0 final$n.mp4; ffmpeg -hide_banner -nostats -i final$n.mp4 -vn -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:"
[ $n = 34 ] && r=1.6 || r=3.2; ffmpeg -v error -y -i final$n.mp4 -vf "fps=$r,scale=190:-1,tile=11x5:padding=4" -frames:v 1 q$n.png; }
fin 17 & fin 34 & wait; echo DONE
