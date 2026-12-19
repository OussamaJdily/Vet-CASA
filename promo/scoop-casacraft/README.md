# Casacraft x Scoop — vertical promo film

38 s, 9:16 agency promo built from **real footage of the live store** (https://scoop-casablanca.vercel.app), not AI video.
Bilingual French + Darija (Arabic script). Original soundtrack and sound design synthesised in code.

## Story (120 BPM grid)
| Time | Scene |
| --- | --- |
| 0–3 s | Hook: "Tu vends des vêtements en ligne ?" with the store's real product cutouts |
| 3–6 s | Tension: DMs pile up ("Prix ?", "Ch7al ?"), unread badge to 99+ |
| 6–8 s | Turn: "Il te faut une vraie boutique." iris into the store |
| 8–13 s | Real Shuffle taps: a complete look in 1 tap |
| 13–17 s | Flavour counter: colour collections |
| 17–20 s | Shop-the-look scroll: smooth like an app |
| 20–24.5 s | Size M, Add to bag, drawer, punch-in on "Checkout · cash on delivery" |
| 24.5–28 s | Real receipts and reviews, trust badges |
| 28–32 s | Desktop and mobile, then "Ta marque mérite ça." |
| 32–38 s | Casacraft end card + DM CTA |

The small transparent Casacraft logo stays on screen for the whole film (ink on light grounds, cream on dark ones).

## Rebuild
```bash
npm i                                  # gsap
node capture/capture.cjs shuffle home rail counter looks product reviews desktop   # records the live site (CDP screencast)
python3 capture/prep_clips.py          # 30 fps image sequences -> assets/clips
python3 audio/make_audio.py            # -> audio/soundtrack.wav
node render.cjs frames <framesDir> 30 4
ffmpeg -i audio/soundtrack.wav -af loudnorm=I=-14:TP=-1:LRA=11 st.wav
ffmpeg -framerate 30 -i <framesDir>/%05d.jpg -i st.wav -c:v libx264 -crf 16 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 256k -shortest out/casacraft-scoop-promo-9x16.mp4
```
Preview a moment in a browser: serve this folder and open `index.html?t=22.5`.

## Swapping in the official logo
The mark in `assets/brand/` is a placeholder lockup. Replace `casacraft-mark.svg` and the inline SVG in `index.html` (`#wm` and `#mark`) with the official file, then re-render.
