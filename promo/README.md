# Scoop — promo films by Casa Craft

Bilingual (French / Arabic) showcase of the Scoop online store, built from frame-accurate screen recordings of the live site.

| Format | File | Use |
|---|---|---|
| 16:9 · 1920×1080 · 52 s | `16x9/Scoop-Film-16x9-FR-AR-by-CasaCraft.mp4` | YouTube, LinkedIn, website, presentations |
| 9:16 · 1080×1920 · 52 s | `9x16/Scoop-Reel-9x16-FR-AR-by-CasaCraft.mp4` | Instagram Reels, TikTok, Stories |
| 16:9 (earlier cut) | `archive/Scoop-Showcase-v3-FR-AR-by-CasaCraft.mp4` | Reference only |

## Chapters (both formats share one 120 BPM timeline)

| Time | Chapter |
|---|---|
| 0:00 | Hook: six cuts on the beat |
| 0:03 | Casa Craft logo sting |
| 0:05 | Scoop wordmark |
| 0:07 | 01 Shuffle: a complete look in one click |
| 0:15 | 02 Categories |
| 0:19 | 03 Home page scroll |
| 0:23 | 04 Pages: shop, new in, looks |
| 0:27 | 05 Product page: size and add to bag |
| 0:32 | 06 Search |
| 0:35 | 07 Mobile |
| 0:41 | 08 Services: cash on delivery, free delivery, exchange, made in Morocco |
| 0:45 | Wall of pages, credits |
| 0:48 | End card: Contactez-moi / تواصل معي |

## Brand

- `brand/casa-craft-logo-real-colours.png`: logo in its original colours (ink #0E0E0E, sky blue #ABEEFE), transparent background.
- `brand/casa-craft-layer-diamond.png`, `brand/casa-craft-layer-base.png`: the two layers used for the logo animation.

## Source

`source/` holds the compositions and tools: `record2.cjs` (Playwright capture with a virtual clock), `film-16x9.html` and `reel-9x16.html` (scene compositions), `music.py` (soundtrack), `render.cjs` and `shots.cjs` (frame renderer and check frames).
