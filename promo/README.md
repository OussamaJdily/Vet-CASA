# CasaCraft promo reels: Ombrine store

Version 2 (1080x1920, 30 fps): `casacraft-full-reel.mp4` (76 s) and `casacraft-ad-15s.mp4`.
Screens are recorded from the live store. No order is sent: the recorder intercepts the order call.

```
node journey.cjs        # one shopper session on a phone -> clips/
node capture.cjs        # desktop clips (hero, anatomy) used by the desktop scene
node render2.cjs full   # film2.html -> frames/ and events.json
python3 audio2.py       # soundtrack, synced to events.json
ffmpeg -framerate 30 -i frames/%05d.jpg -i music2.wav -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:v libx264 -crf 20 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 192k -shortest casacraft-full-reel.mp4
python3 adcut.py        # 15 s cut
```

Version 1 (36 s): `casacraft-ombrine-reel.mp4` (`film.html`, `render.cjs`, `audio.py`).

Version 3 (40 s, no audio, English + Arabic, desktop and phone): `casacraft-40s-en-ar.mp4`.

```
node journey.cjs && node v3capture.cjs   # recordings
node render3.cjs full                    # film3.html -> frames/
ffmpeg -framerate 30 -i frames/%05d.jpg -an -c:v libx264 -crf 19 -pix_fmt yuv420p -movflags +faststart casacraft-40s-en-ar.mp4
```
`assets/logo.png` is the agency logo cut out from its background.
