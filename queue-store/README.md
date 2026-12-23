# QUEUE store

Vite + GSAP ScrollTrigger + Lenis. Seven pages: home, shop, product, lookbook, size guide, shipping, contact.

    npm install
    npm run dev       # local
    npm run build     # outputs dist/ (deploy to Vercel: root directory = queue-store, framework = Vite)

## Edit before launch (src/data.js)
- `CONFIG.whatsapp`: the store WhatsApp number, digits only with country code (or set `VITE_WA_NUMBER`). Currently a placeholder. All orders and contact messages open WhatsApp with it.
- `CONFIG.instagram` / `tiktok`: real profile links.
- `PRODUCTS`: names, prices, copy, sizes, `low: true` for the "Low stock" tag.
- `SIZE_TABLE`: only size M (56 / 72 / 22) comes from the live site. Other sizes are stepped estimates. Replace with real measurements.
- Drop time: every Friday 10:00 Casablanca (`dropDay`, `dropHourUTC`).

## Scroll scenes (home)
Loader, hero rail drop-in with scroll-velocity sway, velocity ticker, pinned horizontal drop rail, pinned pick-of-the-drop timeline, fabric reveals, pinned lookbook strip, order steps progress line, swinging fine-print tags, final countdown, footer rail. Pins are desktop only; phones use native swipe with scroll-snap. Honours `prefers-reduced-motion`.

## Conversion hooks
Live drop countdown, sticky mobile CTA, quick-add with size picker, cart drawer with free-shipping progress bar, WhatsApp checkout with cash on delivery, low-stock tags, sticky add-to-cart bar on product pages.
