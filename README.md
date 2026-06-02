# Gourmet BN

High-end ordering website for **Gourmet BN** (Bandar Seri Begawan, Brunei) — landing page,
menu/product pages, lead capture, and an ordering flow that hands off to WhatsApp today and is
built to plug into our own OS later **without a rewrite**.

> The original single-file prototype is preserved at `legacy/index.html` for reference.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — brand design tokens live in `app/globals.css`
- **Zod** — validation at every data boundary
- Deploy target: **Vercel** (or Netlify / Cloudflare Pages)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

No environment variables are required to run — orders open WhatsApp, leads are logged server-side.
See `.env.example` for the placeholders used by later phases.

## Project structure

```
app/            Routes: / (landing), /menu, /platters, /meal-passes, /contact, /api/leads
components/     UI — brand/, menu/, cart/, passes/, lead/
lib/
  content/      Menu data + provider (the ONLY way pages read content; CMS-ready)
  handoff/      WhatsApp / orders / leads — the seam between UI and where data lives
  config.ts     Brand constants (phone, socials, location)
  format.ts     Money formatting
legacy/         Original index.html prototype (reference only)
docs/           ARCHITECTURE.md + DECISIONS.md  ← read these before making structural changes
```

## Key principles (why it's built this way)

1. **The UI is decoupled from data storage.** All orders/leads flow through `lib/handoff`. Swapping
   WhatsApp → database → OS sync touches only that folder — never pages or components.
2. **The menu is data, not markup** (`lib/content`). A CMS can later implement the same provider
   functions with zero page changes.
3. **One source of truth** for colors (`globals.css`), brand constants (`config.ts`), and money
   formatting (`format.ts`). No duplicated prices or phone numbers.

Full rationale and the roadmap (phases 5–7: lead persistence, DB + OS sync, CMS) are in
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) and [`docs/DECISIONS.md`](docs/DECISIONS.md).
