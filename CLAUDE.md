@AGENTS.md

# Vajravows — Project Spec

> Bengaluru wedding photography & cinematic films studio. Replace every
> `[PLACEHOLDER]` with real values. Content lives in `src/lib/data/*.ts`.

## Brand contact (in src/lib/data/site.ts)
- WhatsApp, email, phone, Instagram, `priceFrom` — all `[PLACEHOLDER]`.
- Stats: weddings / years / cities / films — all `[PLACEHOLDER]`.

## Brand tokens (Tailwind v4 @theme in src/app/globals.css)
charcoal `#1A1A1A` · ivory `#F6F1E9` · bronze `#A9743B` · taupe `#8B8178` · ink `#0C0C0C`.
Use as `bg-charcoal`, `text-ivory`, `border-bronze`, etc.

## Typography (next/font in src/app/layout.tsx)
Display: Cormorant Garamond (`--font-display`). Body: Inter (`--font-body`).

## Stack
Next.js 16 (App Router, TS) · Tailwind v4 · framer-motion. No CMS.
NOTE: Next 16 has breaking changes — see node_modules/next/dist/docs/.

## Structure
- `src/components/` — primitives (Section, Eyebrow, Button, Stat, Reveal,
  Placeholder, Lightbox, VideoEmbed, PageHeader) + chrome (Header, Footer,
  WhatsAppButton).
- `src/components/home/` — the 13 homepage sections.
- `src/lib/data/` — site, weddings, films, portfolio, testimonials, packages,
  team, journal.
- `src/lib/seo.ts` — `pageMeta()` + JSON-LD helpers.

## Pages
`/` (13 sections) · `/films` · `/portfolio` · `/about` · `/investment` ·
`/journal` (+ `/journal/[slug]`) · `/contact`.
SEO: `sitemap.ts`, `robots.ts`, per-page metadata, LocalBusiness + Service JSON-LD.

## Placeholders
`Placeholder` component + `.vv-placeholder` CSS stand in for photography.
Swap for `next/image` once real photos are dropped in `/public` (see
`seed`/`images` fields in the data files).

## Automation
`POST /api/inquire` validates server-side, forwards JSON to
`process.env.N8N_WEBHOOK_URL` (set in `.env.local`). n8n
(sharu0001.app.n8n.cloud) → Google Sheets append + notification.

## Definition of Done
`npm run build` and `npm run lint` pass; surface remaining `[PLACEHOLDER]`s.
