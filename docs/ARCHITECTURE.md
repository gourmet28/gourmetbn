# Gourmet BN — Architecture

> Living document. This describes how the Gourmet BN website is built and **why**,
> so that any future developer (or future us) can extend it without creating
> technical debt. If you change a structural decision, update this file and add an
> entry to `docs/DECISIONS.md`.

---

## 1. What we are building

A high-end, multi-page website for Gourmet BN (Bandar Seri Begawan, Brunei) that replaces
the original single-file `index.html` prototype (preserved in `legacy/`).

Surfaces:

1. **Landing page** — brand story, featured dishes, trust signals, entry points to ordering and meal passes.
2. **Product / menu pages** — Ala-Carte, Sharing Platters, and Healthier Choices (Meal Passes).
3. **Lead capture** — forms that collect interested customers even when they don't order immediately.
4. **Ordering** — a cart + checkout that, *for now*, hands off to WhatsApp with a pre-filled message
   (the same mechanism the prototype used), so nothing in the current operational workflow breaks.

The data system of record today is the **existing internal OS** (local + a Google Sheet), fed manually
from WhatsApp. The website does **not** write to it yet — see §4.

---

## 2. The guiding principle (read this first)

**The website is decoupled from how orders/leads are ultimately stored.**

Customer-facing code never talks directly to WhatsApp, Google Sheets, or the OS. It talks to a small
internal **handoff layer** with two functions — "send this order" and "capture this lead" — and that
layer decides where the data actually goes. Today that's *WhatsApp* (orders) and a *stub* (leads).
Tomorrow it can be a database + automated OS sync, **without touching any page or component.**

This is the single most important defense against technical debt given that the OS currently stores
data locally and via Google Sheets. We never bake those choices into the UI.

```
  Pages / Components
        │  (only ever call these)
        ▼
  lib/handoff/  ──►  OrderDestination   ──►  [ WhatsApp now │ DB + OS sync later ]
                ──►  LeadDestination    ──►  [ stub now      │ Sheet / DB later   ]
```

---

## 3. Tech stack

| Concern            | Choice                          | Why |
|--------------------|---------------------------------|-----|
| Framework          | **Next.js (App Router)**        | Multi-page, SEO, fast, industry-standard, easy to hire for. |
| Language           | **TypeScript**                  | Types catch data-shape bugs before runtime. |
| Styling            | **Tailwind CSS** + design tokens | Consistent design system; the brand palette lives in one place. |
| Content (menu)     | **Typed content layer** (`lib/content`), CMS-ready | See §5. Starts as code, swaps to a CMS with no page changes. |
| Validation         | **Zod**                         | Every lead/order is validated at the boundary. |
| Hosting            | **Vercel** (or Netlify/Cloudflare) | Auto-deploy from GitHub, preview URLs, free tier. Not lock-in. |
| Orders (now)       | **WhatsApp deep link**          | Preserves the current, working workflow. |
| Leads (now)        | **API route stub**              | Ready to point at a Google Sheet / DB later. |

Deliberately **not** added yet (no premature complexity): a database, a payment gateway, user accounts.
Each has a clean seam to add later. See `docs/DECISIONS.md`.

---

## 4. The handoff layer (`lib/handoff/`)

This is the seam between "the website" and "where data lives."

- `types.ts` — the canonical `Order`, `OrderItem`, `Lead`, `Enquiry` shapes (validated with Zod).
- `whatsapp.ts` — builds wa.me deep links (order, platter enquiry, catering enquiry, meal-pass enquiry).
- `orders.ts` — `submitOrder(order)`: today builds a WhatsApp link. The one place to later add
  "also POST to /api/orders → DB → OS."
- `leads.ts` — `submitLead(lead)`: today POSTs to `/api/leads`. The API route is where a future
  Google Sheet / database write goes.

**Rule:** components import from `lib/handoff`, never construct wa.me URLs or fetch endpoints inline.

### How to connect the real OS later (no rewrite)
1. Build one endpoint on the OS side (or a Google Sheets webhook) that accepts the `Order` JSON.
2. In `lib/handoff/orders.ts`, add that destination alongside (or instead of) WhatsApp.
3. Add retries/idempotency there. Pages stay identical.

---

## 5. Content layer (`lib/content/`) — CMS-ready

The menu is **data, not markup.** All dishes, platters, meal passes, sauces, add-ons, and prices live
in typed data (`lib/content/data/*`) behind a provider interface (`lib/content/index.ts`):

```ts
getAlaCarteMenu(): Category[]
getPlatters(): Category[]
getMealPasses(): MealPass[]
getFeatured(): FeaturedItem[]
```

Pages call only these functions. To move to a CMS (e.g. Sanity) later, we implement the *same*
functions against the CMS API — **pages don't change.** Prices/items are never hardcoded in JSX.

Money is stored in **dollars as numbers** in one place; formatting is centralized in `lib/format.ts`.

---

## 6. Project structure

```
app/                      # Next.js App Router (routes)
  layout.tsx              # root layout: fonts, nav, cart provider, footer
  page.tsx                # landing page
  menu/page.tsx           # Ala-Carte menu
  platters/page.tsx       # Sharing Platters + catering
  meal-passes/page.tsx    # Healthier Choices (passes)
  contact/page.tsx        # lead capture
  api/leads/route.ts      # lead intake endpoint (stub → Sheet/DB later)
components/               # presentational + interactive UI
  brand/                  # Nav, Footer, section primitives
  menu/                   # ItemCard, SaucePicker, CategorySection
  cart/                   # CartProvider (context), CartDrawer, AddButton
  passes/                 # PassCard
  lead/                   # LeadForm
lib/
  content/                # menu data + provider (CMS-ready)
  handoff/                # WhatsApp / orders / leads seam
  format.ts               # money & shared formatting
  config.ts               # brand constants (phone, socials, location)
styles/globals.css        # Tailwind + base styles
legacy/index.html          # original prototype (reference only)
docs/                      # this file + decision log
```

---

## 7. Anti-debt rules (enforced by convention)

1. **One source of truth per concern** — content in `lib/content`, brand constants in `lib/config.ts`,
   money formatting in `lib/format.ts`. No duplicated prices or phone numbers.
2. **No inline integrations** — all WhatsApp/lead/order calls go through `lib/handoff`.
3. **Validate at the boundary** — Zod-check every lead/order before it leaves the app.
4. **Secrets in env vars** — never commit keys; `.env.example` documents what's needed.
5. **Typed everything** — no `any` at module boundaries.
6. **Components are presentational** — data fetching/handoff lives in `lib`, not buried in JSX.
7. **Preview before prod** — every change gets a preview deploy; `main` is always shippable.

---

## 8. Roadmap

- **Phase 1–4 (this work):** Next.js foundation, design system, content layer, all pages,
  cart + WhatsApp checkout, lead capture (stub endpoint).
- **Phase 5 (later):** point `api/leads` at a Google Sheet; add Telegram/WhatsApp order alerts.
- **Phase 6 (later):** introduce a database as the source of truth; automate OS sync via the handoff layer.
- **Phase 7 (optional):** headless CMS for staff-editable menu; online payments.
