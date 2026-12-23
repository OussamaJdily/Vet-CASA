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

## Version 4: supplied iPhone and MacBook images (40 s, EN + AR, silent)

`film4.html` places the recordings behind cut-outs of the two device images supplied by the client
(`assets/iphone.png`, `assets/macbook.png`: upscaled 4x with EDSR, then cut out by `device_cutout.py`).
It reuses the version 2 and 3 recordings in `clips/`. `v4capture.cjs` records optional 9:16 phone clips that this film does not use.

```
node render4.cjs full
ffmpeg -framerate 30 -i frames/%05d.jpg -an -c:v libx264 -preset fast -crf 16 -pix_fmt yuv420p -movflags +faststart casacraft-devices-40s.mp4
```

## Version 5: master cut (40 s, EN + AR, silent)

The store's own world becomes the set: hero crowd, clothes and photographs (`assets/looks/`, `assets/bg_*`, from the store's pages).
Dark mode and Arabic are shown in the opening scene. `v5capture.cjs phone|desk` records that opening take; the other clips come from versions 2 and 3.

```
node v5capture.cjs phone && node v5capture.cjs desk
node render5.cjs full
ffmpeg -framerate 30 -i frames/%05d.jpg -an -c:v libx264 -preset fast -crf 16 -pix_fmt yuv420p -movflags +faststart casacraft-master-40s.mp4
```

Headlines: Cormorant Garamond Italic (SIL Open Font License).

## Version 6: QUEUE

`casacraft-queue-40s.mp4`, for queue-casablanca.vercel.app. One camera moves along a clothes rail built from the store's own garments, photos and fonts.
The homepage is recorded with its clock set to just before the drop, so the countdown runs. Nothing is ever sent to the store.

```
node v6capture.cjs phone home & node v6capture.cjs desk home & node v6capture.cjs phone order & node v6capture.cjs desk order & wait
node render6.cjs full
ffmpeg -framerate 30 -i frames/%05d.jpg -an -c:v libx264 -preset fast -crf 16 -pix_fmt yuv420p -movflags +faststart casacraft-queue-40s.mp4
```

Fonts: Instrument Serif and Geist Mono (SIL Open Font License).

## Version 7: monitor

`casacraft-monitor-25s.mp4`: the QUEUE homepage scrolling on a desktop display. The display, desk, keyboard and mouse are a Blender render (`set7_blender.py`), made twice, with the screen bright and dark, and mixed to follow the page. The two people are cut out of a supplied reference picture by @ddooesick.

```
node v7capture.cjs      # then write clips/q_monitor/lum.json: mean brightness (0 to 1) of each frame
python set7_blender.py lit 1.5 110 lit.png && python set7_blender.py dim 1.5 110 dim.png   # needs bpy; saved as assets/set/*.jpg
node render7.cjs full
ffmpeg -framerate 30 -i frames/%05d.jpg -an -c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p -movflags +faststart casacraft-monitor-25s.mp4
```

Titles: Sora (SIL Open Font License).

## Version 8: two stores

`casacraft-two-stores-36s.mp4`: Ombrine and QUEUE in one agency reel. Twelve three-second shots; the desktop and phone windows glide between layouts. It reuses the hero and checkout clips of versions 2, 5 and 6. `assets/wall` holds reduced full-page screenshots.

```
node v8capture.cjs desk atelier product journal & node v8capture.cjs desk lookbook size contact &
node v8capture.cjs phone atelier product journal & node v8capture.cjs phone lookbook size contact & wait
node render8.cjs full
ffmpeg -framerate 30 -i frames/%05d.jpg -an -c:v libx264 -preset fast -crf 17 -pix_fmt yuv420p -movflags +faststart casacraft-two-stores-36s.mp4
```

## Version 9: one reel per store

`casacraft-ombrine-30s.mp4` and `casacraft-queue-30s.mp4`: ten three-second scenes each, both from `film9.html` (`?s=ombrine` or `?s=queue`). They reuse the clips of versions 2 and 5 to 8. Frames around each cut are rendered as five sub-frames and averaged for motion blur.

```
node render9.cjs ombrine full && python3 join9.py ombrine casacraft-ombrine-30s.mp4
node render9.cjs queue full && python3 join9.py queue casacraft-queue-30s.mp4
```

## Version 10: agency palette

`casacraft-ombrine-pro-30s.mp4` and `casacraft-queue-pro-30s.mp4`, from `film10.html`. Ink, studio white, deep teal and one cyan accent from the logo; devices with bezels, glass and floor reflections; push and zoom cuts with nine sub-frames of motion blur.

```
node render10.cjs ombrine full && python3 join10.py ombrine casacraft-ombrine-pro-30s.mp4
node render10.cjs queue full && python3 join10.py queue casacraft-queue-pro-30s.mp4
```

## Version 11: photographer portfolio

`casacraft-carter-30s.mp4`, from `film11.html`: the Carter Studio portfolio seen through a camera. Autofocus opening, nine-blade aperture and shutter-curtain cuts, contact sheet, the three exposure settings acted out (blur, motion, grain). Titles use the site's own typeface. Photos are in `assets/carter/` (`sizes.json` holds their pixel sizes).

```
node v11capture.cjs c_d_home c_m_talk c_m_home & node v11capture.cjs c_d_work c_d_journal c_m_journal &
node v11capture.cjs c_d_red c_m_red c_m_work & node v11capture.cjs c_d_set & wait
node render11.cjs carter full && python3 join11.py carter casacraft-carter-30s.mp4
```

## Version 12: second photographer portfolio

`casacraft-yassine-30s.mp4`, from `film12.html`: the Yassine Amrani portfolio. The first six seconds stay on the site's own hero spiral, whose photos orbit out of the laptop; photos fill the frame and open like doors between scenes; then a photo corridor, words filled with pictures, and the orbit again on the end card. Photos and fonts are in `assets/yassine/`.

```
node v12capture.cjs y_d_hero & node v12capture.cjs y_d_home & node v12capture.cjs y_d_work y_d_contact y_m_contact &
node v12capture.cjs y_d_about y_m_home & node v12capture.cjs y_m_work y_m_rider y_m_about & wait
node render12.cjs yassine full && python3 join12.py yassine casacraft-yassine-30s.mp4
```

## Version 13: one real visit

`casacraft-yassine-scroll-31s.mp4`, from `film13.html`: a single uncut visit to the Yassine Amrani portfolio on a tall screen (six seconds on the hero, home, a clicked project, about), then the same with a thumb on a phone. `v13capture.cjs` also records where each photo card stands in every frame, and the film lifts those cards out of the glass in 3D as the scroll passes them.

```
node v13capture.cjs desk & node v13capture.cjs phone & wait
node render13.cjs scroll full && python3 join13.py scroll casacraft-yassine-scroll-31s.mp4
```

## v14: Carter Studio, oussama jdily studio edition

- `v14capture.cjs desk | phone` records one uncut visit of the portfolio (hero, home, Red Room, work index, about) and the phone clips.
- `film14.html` is the film. The coral dot of the logo is the cursor, then lands as the full stop of "oussama jdily studio."
- `node render14.cjs oj full && python3 join14.py oj oj-studio-carter-36s.mp4` renders 1080x1920, 30 fps, no sound.
- Logo and title font are in `assets/oj/`.

## v15: the whole film is one scroll

- Five seconds of motion graphics: a feed of thumbnails, one photo grows and becomes the hero of the site.
- `v15capture.cjs visit | about | talk` records the site full screen on a phone at 60 fps with finger physics (drag, release, coast).
- `film15.html` joins the recordings and the text pages with the same swipe. The tap on the last button leaves the dot that closes the logo.
- `node render15.cjs full && sh join15.sh oj-studio-one-scroll-40s.mp4` renders 1080x1920, 60 fps, no sound.

## v16: the dot

- Same phone recordings as v15, with a new opening, new hooks and a new ending in the logo colours only (ink, white, coral).
- The dot of the logo carries every transition: it floods the frame from the question mark, opens as a lens on the site, scrolls and taps, then closes "oj." which opens into "oussama jdily studio."
- `film16.html`; `node render16.cjs full && python3 join16.py v16 oj-studio-the-dot-36s.mp4` renders 1080x1920, 60 fps, no sound, with motion blur on the graphics.

## v17: the dot, Yassine Amrani

- Same system as v16 for the second portfolio: `v17capture.cjs home | contact`, `film17.html`, `render17.cjs`, then `python3 join16.py v17 oj-studio-yassine-33s.mp4`.
- The hero's photo ring turns very slowly on the site, so its clock runs up to five times faster while the page is still.

## v18: phone and laptop

- One film for both portfolios, `film18.html?s=carter|yassine`: the site on a phone, then on a laptop, then the contact page on the phone, on the colours of the logo (ink, coral, white).
- Record with `v15capture.cjs visit|talk`, `v17capture.cjs home|contact` (phone) and `v18capture.cjs carter|yassine` (laptop), then `python3 edges18.py` (page colours for the rounded ends of the phone).
- Render: `node render18.cjs carter full`, then `python3 join16.py v18_carter oj-studio-carter-phone-laptop.mp4`; the same with `yassine`.

## v19: Ombrine, the lookbook

- A fashion campaign for the store on phone and laptop: plates in the colours of the looks, four lengths of cloth as the only transition, cut-out models, a serif in English and Arabic.
- Record: `node v19phone.cjs home`, `node v19phone.cjs order` (the Arabic store; no order is sent), `node v19laptop.cjs ombrine`, then `python3 edges18.py o_home o_order`.
- Render: `node render19.cjs full`, then `python3 join16.py v19 oj-studio-ombrine-lookbook.mp4`.
- Cormorant Garamond and Amiri in `assets/couture` are under the SIL Open Font License 1.1.

## v20: the store

- The website itself is the subject, in the colours of the logo: a home that moves, one click to dark mode, English and Arabic, checkout in three taps, on phone and laptop.
- Record: `node v19phone.cjs home | lang | order`, `node v19laptop.cjs night`, then `python3 edges18.py o_home o_lang o_order`.
- Render: `node render20.cjs full`, then `python3 join16.py v20 oj-studio-ombrine-store.mp4`.

## v21: the razor cut

- For the barbershop site, in the colours of the logo. One idea: "cut the calls", and a razor line slices each scene in two; the halves slide apart and the next scene is behind them.
- Record: `node v21phone.cjs home | book` (the form is filled in, nothing is sent), `node v21laptop.cjs barber`, then `python3 edges18.py --skip=14 b_home b_book`.
- Render: `node render21.cjs full`, then `python3 join16.py v21 oj-studio-barbor.mp4`.

## v22: the chameleon

- For the Scoop store, whose home page changes colour with every shuffle. The whole film takes the colour of the page: the background turns scale by scale from the point of the tap, the phone and the laptop are the colour of the room, and words come out of the background. The two o's of "look" are a chameleon's eyes, and its tongue pulls the laptop in.
- Record: `node v22phone.cjs shuffle | buy` (no order is sent), `node v22laptop.cjs scoop`, then `python3 edges18.py s_shuffle s_buy`. The marks of the recordings are written into `film22.html`, so a new recording needs new marks there.
- Render: `node render22.cjs full`, then `python3 join16.py v22 oj-studio-scoop.mp4`.

## v23: the queue

- For the QUEUE store. One shot from above: people queue across a square, and the phone lying on the floor is the door of the store. The page's own countdown runs out, the doors open and the square rushes in. The person in coral is the dot of the logo. People are drawn on a canvas in `film23.html` from the time alone, so any frame can be rendered by itself.
- Record: `node v23phone.cjs drop | order` (the clock of the recorded browser is set to just before the drop; no order is sent), `node v23laptop.cjs queue`, then `python3 edges18.py u_drop u_order`.
- Render: `node render23.cjs full`, then `python3 join16.py v23 oj-studio-queue.mp4`.

## v25: the pour

- For the Ferea cafe site. A cold, empty phone is filled with coffee like a glass; the full glass is the site's own loading screen, which then opens. The coffee is one WebGL shader in `film25.html` (a pool, a stream and drops joined into one body), driven by the time alone, and it also carries the scene changes and turns into the coral of the logo.
- Record: `node v25phone.cjs home | order`, `node v25laptop.cjs home` (nothing is sent), then `python3 edges18.py f_home f_order`.
- Render: `node render25.cjs full`, then `python3 join16.py v25 oj-studio-ferea.mp4`.

## v26: flavours

- A second film for the Scoop store. One material: scoops of gelato, modelled and rendered in Blender. "Your store is vanilla", then a scoop of each of the store's five colours falls on the tower and the phone lands on top like the wafer. Between the scenes scoops fall past the lens, the laptop is served on three of them, and the cherry on the last one becomes the coral of the logo.
- Gelato: `gelato_blender.py vanilla|pistachio|strawberry|lemon|blueberry|peach|cone|cherry pixels samples out.png` (needs `bpy` and `numpy`), saved as `assets/gelato/*.webp`.
- Record: `node v26phone.cjs home`, `node v26laptop.cjs home`, then `python3 edges18.py g_home`. The order is the `s_buy` recording of v22 (no order is sent).
- Render: `node render26.cjs full`, then `python3 join16.py v26 oj-studio-scoop-2.mp4`.

## v27: always open

- The Scoop store again, without the gelato: the store is the subject. A painted rolling shutter ("your shop closes at 8.") goes up on the store standing on a shop counter ("this one never does."). The clock runs from 20:00 to 03:05 and the room goes dark while the laptop keeps scrolling, an order comes in ("sold while you sleep."), and the shutter comes down with "now open yours.".
- Shutter and counter: `shop_blender.py shutter assets/shop/lettering-hook.png 48 out.png`, `shop_blender.py counter - 64 out.png` (needs `bpy` and `numpy`), saved as `assets/shop/*.webp`.
- Record: `node v27phone.cjs home`, `node v27laptop.cjs home`, then `python3 edges18.py h_home`. The order is the `s_buy` recording of v22 (no order is sent).
- Render: `node render27.cjs full`, then `python3 join16.py v27 oj-studio-scoop-open.mp4`.

## v28: the darkroom

- The Yassine Amrani portfolio again, in the photographer's own place. "Your best work is in the dark." over a blank sheet in the developing tray; "let's develop it." and the site comes up in the paper like a print, then comes alive full screen. The page is hung on the line with the other prints, the laptop stands on the bench under the safelight, the white light is switched on for the contact page, and the safelight itself becomes the dot of the logo.
- Tray, wall, safelight and peg: `darkroom_blender.py tray|room|lamp|peg samples out.png` (needs `bpy` and `numpy`), saved as `assets/darkroom/*.webp`. They are lit in white; the film multiplies them by the red light. The liquid, the sheet and the development are a shader in `film28.html`.
- Recordings: `y_home` and `y_contact` (`v17capture.cjs`), `d_yassine` (`v18capture.cjs`), then `python3 edges18.py y_contact`. No email is sent.
- Render: `node render28.cjs full`, then `python3 join16.py v28 oj-studio-yassine-darkroom.mp4`.

## v29: the billboard

- The OBJ agency site, for freelancers and advertising agencies: "you advertise everyone." / "except yourself." on a tall board at night whose face is made of fifteen turning blades. The blades turn to the site itself, the camera goes into it, and every other sentence is a poster on the same board; the laptop and the phone stand on its walkway. The last turn is plain coral and becomes the dot of the logo.
- The board: `billboard_blender.py samples out.png` (needs `bpy` and `numpy`, uses helpers of `darkroom_blender.py`), saved as `assets/billboard/board.webp`. The blades and posters are drawn in `film29.html`.
- Recordings: `node v29phone.cjs home`, `node v29phone.cjs test`, `node v29laptop.cjs home`, then `python3 edges18.py o_home` and `o_test`. The seven questions of the test are answered in the page; no contact form is filled or sent.
- Render: `node render29.cjs full`, then `python3 join16.py v29 oj-studio-obj-billboard.mp4`.

## v30: the slides

- The Carter Studio portfolio, for photographers and filmmakers: "your photos deserve more than a grid." over nine slides on a light table; the middle one is the site and the camera goes into its window. The page comes out as a slide again and drops into a projector, which throws the sentences on the wall behind the laptop and the phone. The last slide is empty, "the next one is yours.", and its coral dot becomes the dot of the logo.
- Mount and room: `slides_blender.py mount|room samples out.png` (needs `bpy` and `numpy`, uses helpers of `darkroom_blender.py`), saved as `assets/slides/*.webp`. The room is lit in white; `film30.html` multiplies it by the projected light.
- Recordings: `p_visit` and `p_talk` (`v15capture.cjs`), `d_carter` (`v18capture.cjs`), then `python3 edges18.py p_talk`. The film stops on the tap on "Book a shoot"; nothing is sent.
- Render: `node render30.cjs full`, then `python3 join16.py v30 oj-studio-carter-slides.mp4`.

## v31: the frame

- Yassine Amrani's portfolio as a brand promo, no film set: flat pages in the colours of the logo, big type, and the four corners of a viewfinder that hold every subject in turn. Hook: "still sending your photos on whatsapp?" over a photo that loses quality each time it is sent. Then "send one link.", which opens into the site; phone, laptop, four kinds of work, "one tap to book you.", "you're next."
- Recordings: `y_home`, `y_contact` (run `python3 edges18.py` on both) and `d_yassine`. The film stops on the tap on "Send email"; nothing is sent.
- Render: `node render31.cjs full`, then `python3 join16.py v31 oj-studio-yassine-frame.mp4`.
