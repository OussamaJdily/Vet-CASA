import json,subprocess
P=json.load(open('adparts.json'))
v=''.join(f"[0:v]trim=start_frame={round(a*30)}:end_frame={round(a*30)+round(d*30)},setpts=PTS-STARTPTS[v{i}];" for i,(a,d) in enumerate(P))
v+=''.join(f'[v{i}]' for i in range(len(P)))+f'concat=n={len(P)}:v=1[v]'
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','casacraft-full-reel.mp4','-i','music_ad.wav','-filter_complex',v+';[1:a]loudnorm=I=-14:TP=-1.5,aresample=48000[a]','-map','[v]','-map','[a]','-c:v','libx264','-preset','slow','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart','-c:a','aac','-b:a','192k','-shortest','casacraft-ad-15s.mp4'],check=True)
