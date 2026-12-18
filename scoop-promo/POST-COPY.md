# Scoop Casablanca: copy to publish with the promo

Film: `renders/scoop-casablanca_casacraft_9x16.mp4` (1080×1920, 30 fps, 35 s).
Covers: `renders/cover-9x16.png` (Reel/TikTok cover), `renders/cover-4x5.png` (feed post / carousel first slide), `renders/thumb-16x9.png` (YouTube / Facebook link).

## Instagram Reels / Facebook Reels

**FR**

> Ceci n'est pas une glace. C'est votre prochaine tenue.
> Pistache, Fraise, Citron, Myrtille : choisissez votre parfum, on vous livre le look complet.
> Livraison offerte dès 1 500 DH · Paiement à la livraison · Échange sous 7 jours.
> Commandez sur scoop-casablanca.vercel.app (lien en bio).

**Darija**

> هادي ماشي گلاص… هادي هي اللبسة الجاية ديالك.
> فستق، فريز، ليمون ولا توت؟ ختار النكهة ديالك وحنا نوصلو ليك اللوك كامل.
> التوصيل فابور من 1500 درهم · الخلاص عند الاستلام · التبديل في 7 أيام.
> طلب دابا: scoop-casablanca.vercel.app

**Hashtags** (5 to 8, no more):
`#ScoopCasablanca #ModeCasablanca #Casablanca #MarocFashion #MadeInMorocco #StyleMaroc #CasaStyle #LookDuJour`

## TikTok

Caption (short; the on-screen text carries the rest):

> Ceci n'est pas une glace. هادي ماشي گلاص · Choisis ton parfum, lien en bio
> `#ScoopCasablanca #Casablanca #ModeMaroc #fyp`

Add a trending sound in the app at low volume under the film's own effects (see the note on music below).

## YouTube Shorts

Title: `Ceci n'est pas une glace · Scoop Casablanca`
Description: the FR caption above, then the Darija one, then the link.

## Ad set-up (Meta / TikTok Ads)

- Primary text: the FR caption's first two lines; add the Darija version as a second ad, same creative, so the platforms test both.
- Headline: `Choisissez votre parfum` / `ختار النكهة ديالك`
- CTA button: **Acheter** / **Shop now**, pointing to the store.
- Targeting suggestion: Casablanca, Rabat, Marrakech, Tanger; ages 20 to 40; interests in fashion, shopping and Zara/Mango-type brands.
- Hook test: the first 2 seconds already carry the line and the image (frame 0 is the thumbnail); to A/B-test a second hook, cut the film to start at 7 s (the first flavour) with `--start 7`.

## Music

The film ships with designed sound effects only (whooshes, pops, cursor clicks, a riser into the logo hit, a sparkle on the CasaCraft sign-off), all royalty-free (Pixabay licence, see `assets/sfx/CREDITS.md`). No music track is baked in, because the platforms rank videos higher when they use a trending sound picked in-app, and a baked-in track would clash with it. To bake a music bed into the file instead, drop an MP3 into `assets/` and add an `<audio id="music" ... data-volume="0.35">` line to `index.html`, then re-render.
