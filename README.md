# Kringle Studio

Next.js (App Router), React, TypeScript, Motion and CSS Modules.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
npm test        # type check
```

## Structure

- `src/app` routes, global styles, metadata, sitemap
- `src/components` page sections, one folder per page
- `src/components/interactive` WebGL ribbon, quote deck, image trail, footer loop, order form
- `src/lib/projects.ts` case study content; add an entry to create a page
- `src/lib/site.ts` navigation, contact details, page metadata
- `legacy/vet-casa` the previous project files

## Environment (optional)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL used in metadata and the sitemap |
| `NEXT_PUBLIC_ORDER_ENDPOINT` | Endpoint that receives the contact form. Without it the form opens the visitor's email app |
