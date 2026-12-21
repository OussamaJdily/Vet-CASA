# CasaCraft promo reel: Ombrine store

1080x1920, 30 fps, 36.5 s. Screens are recorded from the live store (light/dark, English/Arabic).

```
node capture.cjs      # record the store into clips/
python3 audio.py      # synthesize the soundtrack
node render.cjs full  # compose frames from film.html
ffmpeg -framerate 30 -i frames/%05d.jpg -i music.wav -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:v libx264 -crf 19 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 192k -shortest casacraft-ombrine-reel.mp4
```
