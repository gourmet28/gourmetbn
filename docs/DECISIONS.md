# Decision Log

Short records of *why* we made structural choices, so future changes are informed.
Append new entries; don't rewrite history.

---

### ADR-001 — Rebuild as Next.js + TypeScript + Tailwind on Vercel
**Date:** 2026-06-02
**Context:** The site was a single 1,488-line `index.html` with inline CSS/JS. Hard to extend,
no SEO structure, no reuse, every change is a manual file upload.
**Decision:** Rebuild as a multi-page Next.js (App Router) app in TypeScript, styled with Tailwind,
deployed on Vercel.
**Why:** Industry-standard, fast, SEO-friendly, large hiring pool, painless deploys/previews.
**Consequences:** Requires Node tooling and a build step (vs. opening an HTML file), but unlocks
everything else.

---

### ADR-002 — Decouple the UI from data storage via a handoff layer
**Date:** 2026-06-02
**Context:** The OS stores data locally + in Google Sheets, fed manually from WhatsApp. Wiring the
UI directly to any of these would lock the design to a fragile, temporary backend.
**Decision:** All orders/leads go through `lib/handoff`. The UI never touches WhatsApp/Sheets/OS directly.
**Why:** Lets us swap WhatsApp → database → OS sync with zero changes to pages/components. Prevents
the most likely source of future technical debt.
**Consequences:** One extra indirection layer; well worth it.

---

### ADR-003 — Keep WhatsApp as the order mechanism for now
**Date:** 2026-06-02
**Context:** Today, orders are placed by redirecting customers to WhatsApp with a pre-filled message;
staff manually enter them into the OS. This works.
**Decision:** Preserve WhatsApp checkout in the new site; defer the database/automated OS sync to a
later phase (behind the handoff layer).
**Why:** Ship a far better website now without disrupting a working operational flow or building
backend infrastructure prematurely.
**Consequences:** Orders are still entered manually for now. Acceptable; upgradeable later with no rewrite.

---

### ADR-004 — Menu lives in a typed content layer, not in markup
**Date:** 2026-06-02
**Context:** Prices/items were hardcoded across HTML. A CMS is wanted eventually for non-technical edits.
**Decision:** Menu data lives in `lib/content` behind provider functions. Pages read only those functions.
**Why:** Single source of truth for content; a future CMS implements the same interface with no page changes.
**Consequences:** Staff still need a developer to edit the menu until the CMS phase; the migration path is clean.

---

### ADR-005 — Model Healthier Choices as Meal Passes, not subscriptions
**Date:** 2026-06-02
**Context:** The business sells redeemable meal passes (10/20/40 meals). Subscription framing deters customers.
**Decision:** Model and describe Healthier Choices as one-time **meal passes**, not recurring subscriptions.
No recurring-billing data model or "subscribe" language.
**Why:** Matches what's actually sold and tested, and what customers respond to.
**Consequences:** No subscription/billing engine needed. If recurring billing is ever wanted, it's a new ADR.

---

### ADR-006 — No database / payment gateway yet
**Date:** 2026-06-02
**Context:** Brunei payment context favors bank transfer/cash + manual confirmation; volume doesn't yet
justify a gateway or DB.
**Decision:** Defer both. Lead capture posts to a stub API route ready to point at a Sheet/DB.
**Why:** Avoid premature complexity and fees. Clean seams exist to add both later.
**Consequences:** Leads aren't persisted server-side until ADR superseded; tracked as Phase 5.
