# Casacraft — Case study Scoop (9:16, v2)

42 s agency case-study film. Every screen is **real footage of the live store** https://scoop-casablanca.vercel.app,
recorded in realistic phone and laptop mockups, with the real taps, clicks and cursor path. No AI-generated video.
Casacraft logo (from the agency's own file, background removed) on screen for the whole film; performed on the end card.

| Time | Scene |
| --- | --- |
| 0–3 | Hook: "Ton Instagram ne suffit plus." over the live store on a phone (real Shuffle taps) |
| 3–5 | Problem, one word per beat: DMs sans fin · « Prix ? » · Ventes perdues · Clients partis |
| 5–7 | Logo assembles: "On construit des boutiques qui vendent." |
| 7–9 | Case study title card: Scoop, Casablanca; laptop rises |
| 9–15 | Laptop: real cursor clicks Shuffle ×3, Men, Shuffle, "Add the look" → bag drawer |
| 15–19 | Laptop: real wheel scroll through Pick a flavour and Fresh off the rail |
| 19–23 | Phone: flavour counter taps (mobile-first) |
| 23–27.5 | Phone: size M → Add to bag → drawer → punch-in on "Checkout · cash on delivery" |
| 27.5–31 | Laptop + phone together: same store everywhere |
| 31–34 | Phone: real receipts, reviews and guarantees |
| 34–36.5 | "Ta marque mérite ce niveau." |
| 36.5–42 | Logo performed (plate drops onto base) + DM call to action |

## Pipeline
- `capture/vcap.cjs` + `capture/shots.cjs`: time-warp capture. The page's clocks, animation frames and CSS animations run at 0.25× while a CDP screencast records, then frames are retimed to a constant 30 fps (75–228 fps source), so the site's own animations are perfectly smooth. Inputs are scripted and logged for the cursor and touch overlays.
- `assets/brand/`: `casacraft-logo.png` (original, transparent), `casacraft-logo-light.png` (white plate for dark backgrounds), `layer-base.png` / `layer-plate-*.png` (animation layers).
- `index.html`: the composition (GSAP timeline; device mockups built in HTML/CSS); `render.cjs` renders it frame by frame.
- `audio/make_audio.py`: original soundtrack and sound design, synthesised from scratch and locked to picture.

```bash
npm i
node capture/shots.cjs d_hero d_scroll m_shuffle m_counter m_product d_looks m_looks m_reviews
python3 audio/make_audio.py
node render.cjs frames <dir> 30 4
ffmpeg -i audio/soundtrack.wav -af loudnorm=I=-14:TP=-2:LRA=11 st.wav
ffmpeg -framerate 30 -i <dir>/%05d.jpg -i st.wav -c:v libx264 -crf 15 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 256k -shortest out/casacraft-scoop-case-study-9x16.mp4
```
