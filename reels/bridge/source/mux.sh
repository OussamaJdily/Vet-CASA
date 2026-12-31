# mux.sh dir audio dur limit out   (audio "copy:file.mp4" keeps the finished soundtrack)
cd "$(dirname "$0")"; V='-vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 17 -preset slow -r 60 -colorspace bt709 -color_primaries bt709 -color_trc bt709'
case "$2" in copy:*) A="-c:a copy"; I="${2#copy:}";; *) A="-af loudnorm=I=-14:TP=-2:LRA=11,aresample=192000,alimiter=limit=$4:attack=3:release=60:level=false,aresample=48000 -c:a aac -b:a 256k"; I="$2";; esac
(cd $1 && ls seg_*.mkv | sed "s/.*/file '&'/" > sl.txt); ffmpeg -v error -y -f concat -safe 0 -i $1/sl.txt -i "$I" -map 0:v -map 1:a $V $A -t $3 -movflags +faststart $5
ffprobe -v error -count_packets -show_entries stream=codec_type,width,height,r_frame_rate,nb_read_packets,duration -of csv=p=0 $5; ffmpeg -hide_banner -nostats -i $5 -vn -af ebur128=peak=true -f null - 2>&1 | tail -12 | grep -E "I:|Peak:"
