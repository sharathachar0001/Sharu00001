@AGENTS.md

# CLAUDE.md — Vajravows Website

> This file is read automatically by Claude Code at the start of every session. It is the source of truth for the project. Keep it updated as the site evolves.

## PROJECT

Build and maintain the marketing website for **Vajravows** — a premium **cinematic wedding film + editorial photography studio** based in Bengaluru, Karnataka, India.

- **Instagram:** @vajravows_weddingfilms
- **Service area:** Bengaluru + 8 Karnataka cities; available across India and for destination weddings.
- **Audience:** Couples (and their families) planning full Indian multi-event weddings — Haldi, Mehndi, Sangeet, Wedding, Reception — plus intimate weddings and pre-weddings.
- **Primary objective:** Convert visitors into qualified inquiries via (a) a contact form and (b) one-tap **WhatsApp** chat. WhatsApp is the priority CTA.
- **Positioning:** Not a guy with a camera who shows up on the day. A studio that plans coverage around the rituals and the light, then disappears into the day and returns a film that feels like the day actually felt.

## TECH STACK (do not switch without asking)

- **Next.js (latest, App Router) + TypeScript**
- **Tailwind CSS** for all styling (use design tokens below; no hardcoded hex in components)
- **Framer Motion** (`motion`) for tasteful scroll/hover animation
- **next/font** for self-hosted Google fonts (Cormorant Garamond + Inter)
- **next/image** for every image (lazy by default, responsive sizes)
- **Deployment target:** Vercel
- **Forms:** a Next.js Route Handler (`app/api/inquire/route.ts`) that POSTs the lead to an n8n webhook (env var `N8N_WEBHOOK_URL`). Never hardcode the URL.

## BRAND TOKENS

Define these as Tailwind theme tokens / CSS variables and use them everywhere:

| Token        | Value      | Use                                  |
|--------------|------------|--------------------------------------|
| `charcoal`   | `#1A1816`  | Primary dark sections, footer        |
| `ivory`      | `#F4EFE7`  | Light sections background            |
| `bronze`     | `#A07E5A`  | Accents, hairlines, hover, eyebrows  |
| `taupe`      | `#C9BCA8`  | Secondary text on dark               |
| `ink`        | `#2B2926`  | Body text on light                   |

- **Display / headings:** Cormorant Garamond (serif), high contrast, generous letter-spacing on hero + section labels.
- **Eyebrow labels:** Inter, ALL CAPS, ~12px, wide tracking, bronze.
- **Body:** Inter, ~16–18px, relaxed line-height.
- **Couple names** in feature sections: large Cormorant, wide tracking, e.g. `PRIYA & ARJUN`.

## ART DIRECTION

Cinematic, editorial, timeless, emotional. Dark/light contrast, heavy negative space, image- and video-forward. Full-bleed imagery, cinematic crops. Hero uses slow Ken-Burns zoom or muted looping video with poster fallback + dark bottom gradient. Optional very-low-opacity film-grain overlay. Motion = fade/slide-up on scroll (intersection observer), slow hover zoom on gallery tiles, smooth scroll. **No bright colors, no bouncy/flashy animation, no generic template feel.**

## SITE STRUCTURE

Pages (App Router routes):

- `/` — Home (primary landing; sections below)
- `/films` — Cinematic showreel + individual wedding films (lazy YouTube/Vimeo embeds, lightbox)
- `/portfolio` — Photography galleries, grouped by wedding or event type
- `/about` — Studio + founder story, the team
- `/investment` — 3 package tiers, what's included, pricing FAQ
- `/journal` — SEO blog (MDX-ready)
- `/contact` — Inquiry form + WhatsApp + email + IG

**Global chrome:**
- Sticky header: transparent over hero, turns solid `charcoal` on scroll. Logo left, nav, bronze-outlined **"Inquire"** button right. Mobile: hamburger → full-screen overlay.
- Persistent floating **WhatsApp** button bottom-right on every page.
- Footer: charcoal; tagline; columns Navigate / Connect (IG, WhatsApp, email, phone) / Newsletter; `© {year} Vajravows`.

## HOMEPAGE SECTIONS (build in this order, each a component)

1. **Hero** — full-viewport video/still, eyebrow `CINEMATIC WEDDING FILMS & PHOTOGRAPHY · KARNATAKA + BEYOND`, H1 **"Your wedding, the way it actually felt."**, subhead, two CTAs: **Inquire / Check Your Date** + **Watch Our Films**.
2. **Trust bar** — 4 stats (serif numbers): `{weddings}+ Weddings Filmed · {years} Years · {cities} Cities · {films}+ Films Delivered`.
3. **Positioning** — dark. "Most studios show up on the day. We plan it, then disappear into it." Bronze-tick checklist of 5 differentiators (planning around rituals/light, unified film+photo team, no constant posing, a film that feels like the day, on-time delivery).
4. **Films showcase** — one large embedded film + 2–3 thumbnails (lightbox). CTA → /films.
5. **Portfolio grid** — masonry/justified 9–12 images, hover zoom. CTA → /portfolio.
6. **Services** — cards: Wedding Films / Wedding Photography / Pre-Wedding & Couple Shoots / Multi-Event Coverage.
7. **About teaser** — founder/team photo + 2 short paragraphs. CTA → /about.
8. **Process** — 3 steps (Tell us your story → We build the coverage plan → Be fully present).
9. **Investment teaser** — "Wedding collections from ₹{from}." CTAs: See packages + Check your date on WhatsApp.
10. **Testimonials** — 3–5 real quotes, 5 bronze stars, couple + city; slider on mobile.
11. **Featured weddings** — Solène-style full-bleed horizontal bands: image + `COUPLE NAMES` + `Venue · City · Date` + "Watch the film →" on hover.
12. **FAQ** — accordion (booking lead time, all events covered, delivery time, travel/destination, # photos & film length, customisation, how to reserve).
13. **Final CTA** — dark full-bleed: "Your date might still be open. Let's find out." + Inquire + WhatsApp.

## CONTENT MODEL (keep editable, not buried in markup)

Store editable content in typed data files under `/content` or `/lib/data` (e.g. `site.ts`, `testimonials.ts`, `weddings.ts`, `packages.ts`, `faqs.ts`). Components import from there. This lets the owner update copy/images without touching JSX.

Key config values (`/lib/data/site.ts`):
```
whatsappNumber: "[91XXXXXXXXXX]"
email: "[hello@vajravows.com]"
phone: "[+91XXXXXXXXXX]"
instagram: "https://instagram.com/vajravows_weddingfilms"
stats: { weddings: "[150]", years: "[6]", cities: "[8]", films: "[120]" }
priceFrom: "[₹___]"
```
WhatsApp link format:
`https://wa.me/{whatsappNumber}?text=Hi%20Vajravows%2C%20I'd%20like%20to%20check%20availability%20for%20my%20wedding%20date.`

## INQUIRY FORM

Route Handler `app/api/inquire/route.ts`. Fields: name, whatsapp, email, weddingDate(s), venueCity, events[] (Haldi/Mehndi/Sangeet/Wedding/Reception/Pre-wedding), coverage (Film/Photo/Both), budgetRange, message. Validate server-side. On success, POST JSON to `process.env.N8N_WEBHOOK_URL`, return a success state to the client. Never block the UI if the webhook is slow — handle errors gracefully and still confirm to the user.

## SEO REQUIREMENTS

- Per-page `metadata` (unique title + description). Target keywords: "wedding photographer Bengaluru", "cinematic wedding films Karnataka", "wedding videographer Bangalore", and "{city} wedding photographer" per served city.
- One `<h1>` per page; logical heading order.
- JSON-LD `LocalBusiness` + `Service` in the root layout / per page.
- Descriptive `alt` text and file names on all images.
- `sitemap.ts` + `robots.ts`. Clean URLs. Strong Core Web Vitals (optimize images, lazy embeds).

## VOICE & COPY RULES

Confident, specific, warm — never salesy or cliché. Short sentences. Address the couple as "you." Lead with how the day will *feel* and what is *handled for them*, not gear specs. Avoid "capturing moments that last a lifetime" and similar filler unless reframed concretely.

## CODING CONVENTIONS

- TypeScript strict. Small, single-responsibility components in `/components`. Reusable `Section`, `Eyebrow`, `Button`, `Stat` primitives.
- Tailwind utility classes; tokens only (no raw hex in JSX). Mobile-first; test at 375px, 768px, 1280px.
- Accessibility: semantic HTML, alt text, keyboard-navigable menu/accordion, AA contrast, visible focus states.
- Use `next/image` and `next/font` always. Lazy-load all video/embeds.
- Keep placeholder images and `[PLACEHOLDER]` copy clearly marked where real assets are missing.
- Run `npm run build` and `npm run lint` before declaring a task done.

## DEFINITION OF DONE (per page)

Responsive at all breakpoints · tokens used (no stray hex) · images via next/image with alt text · metadata + heading structure correct · animations subtle and not janky · builds and lints clean · placeholder content clearly marked.

## CURRENT STATUS / TODO

- [ ] Scaffold Next.js + Tailwind + Framer Motion, fonts, tokens, global header/footer/WhatsApp button
- [ ] Home page (all 13 sections)
- [ ] /films, /portfolio, /about, /investment, /journal, /contact
- [ ] Inquiry API route + n8n webhook
- [ ] SEO (metadata, JSON-LD, sitemap, robots)
- [ ] Replace placeholders with real assets, deploy to Vercel
