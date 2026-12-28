cd /tmp/claude-0/s/225899765348/scratchpad/v2
J=""; for a in $(seq 0 60 480); do z=$((a+60)); [ $z -gt 510 ]&&z=510; J="$J s:$a:$z"; done; for a in $(seq 0 85 935); do J="$J k:$a:$((a+85))"; done
echo $J | tr ': ' ' \n' | xargs -P $(nproc) -L1 sh -c 'node render.js $0 seg $1 $2; echo ok $0 $1 $2'
for f in s k; do D=17; [ $f = k ]&&D=34; ls ${f}_seg_*.mkv | sed "s/.*/file '&'/" > $f.txt
V=volume=1; [ $f = k ]&&V="volume='if(lt(t,7.2),1.75,1)':eval=frame"; [ $f = s ]&&V="volume='if(lt(t,3.8),1.35,1)':eval=frame"
ffmpeg -v error -y -f concat -safe 0 -i $f.txt -i $f.wav -t $D -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -af "$V,volume=-2dB,alimiter=limit=0.79:level=0:attack=2:release=60" -c:v libx264 -preset medium -crf 15 -maxrate 22M -bufsize 30M -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -r 30 -c:a aac -b:a 256k -ar 48000 -movflags +faststart $f.mp4; done; echo FINISHED
