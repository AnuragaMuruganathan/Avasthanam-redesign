# Avasthanam

The avasthanam.com site, rebuilt in Next.js 16 (App Router, Cache Components) with Tailwind CSS v4, GSAP, Motion and Lenis.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # every page is prerendered; only /api/contact runs on demand
npm start
```

Copy `.env.example` to `.env.local` and fill in the SMTP settings to have the contact form send email. Without them, the form hands the visitor's message to WhatsApp instead.

## Where things live

| What | Where |
| --- | --- |
| All copy and data (programmes, retreats, Siddhas, FAQs, articles, legal) | `src/content/*.ts` |
| Contact details, navigation, the seasonal offer | `src/content/site.ts` |
| Silent-retreat batch dates (drives the live date finder) | `batches` in `src/content/retreats.ts` |
| Design tokens (colours, type steps, spacing) | `src/app/globals.css` |
| Home page sections | `src/components/home/` |
| Shared sections and the programme page template | `src/components/sections/`, `src/components/templates/` |

A new retreat or course is one object in `retreats.ts` or `programs.ts`. It gets its own page at `/<slug>` and a row in the home page line-up. Old `.php` URLs redirect to their new paths (see `next.config.ts`).

## Assets

The images are the original site's, mirrored into `public/assets` by `node scripts/fetch-assets.mjs`, then shrunk for deployment by `node scripts/optimize-images.mjs` (WebP, capped to the size each image is shown at, unused files removed; originals kept in `.cache/assets-original`, which is never deployed). After adding or replacing an image, run the optimiser and then `python scripts/image-manifest.py` so its dimensions are known to `next/image`.

## Type

One family throughout, Lexend: the face of the Avasthanam wordmark.
