# Vajravows

Bengaluru wedding photography & cinematic films studio — marketing site.

Built with **Next.js 16** (App Router, TypeScript), **Tailwind CSS v4**, and **framer-motion**.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Content

All copy and data live in `src/lib/data/*.ts`. Search the codebase for
`[PLACEHOLDER]` and replace with real values (contact details, stats, pricing,
testimonials). Drop real photos/films into `/public` and swap the `Placeholder`
component / `seed` fields for `next/image`.

## Pages

`/` · `/films` · `/portfolio` · `/about` · `/investment` · `/journal` (+ `[slug]`) · `/contact`.

## Inquiry automation

`POST /api/inquire` validates leads and forwards them to `N8N_WEBHOOK_URL`.

1. Copy `.env.example` to `.env.local`.
2. In n8n, add a Webhook trigger node and paste its Production URL as
   `N8N_WEBHOOK_URL`.
3. Chain Google Sheets (append row) + a notification node.

## Deploy

```bash
vercel
vercel --prod
```

Add `N8N_WEBHOOK_URL` in Vercel → Settings → Environment Variables, then connect
your custom domain.

See `CLAUDE.md` for the full project spec.
