# sh join15.sh out.mp4 : encodes frames/v15 at 60 fps, no sound
ffmpeg -v error -y -framerate 60 -i frames/v15/%05d.jpg -an -c:v libx264 -preset medium -crf 18 -maxrate 16M -bufsize 32M -vf scale=in_range=pc:out_range=tv:out_color_matrix=bt709 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -pix_fmt yuv420p -movflags +faststart "$1"
