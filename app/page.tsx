import Link from "next/link";
import { SITE } from "@/lib/config";
import { getFeatured } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { PageShell } from "@/components/brand/Page";

const TRUST = [
  { label: "Delivery", val: SITE.deliveryDays },
  { label: "Serving Brunei since", val: String(SITE.since) },
  { label: "Macro-counted", val: "Meal Passes" },
];

const CATEGORIES = [
  {
    href: "/menu",
    eyebrow: "Everyday",
    title: "Ala-Carte",
    desc: "Chef-prepared bowls, pasta & protein plates. Order online, delivered Mon–Sat.",
  },
  {
    href: "/platters",
    eyebrow: "For the table",
    title: "Sharing Platters",
    desc: "Grill, seafood & charcuterie for gatherings — plus full-service event catering.",
  },
  {
    href: "/meal-passes",
    eyebrow: "Healthier choices",
    title: "Meal Passes",
    desc: "Macro-counted meals from $10. Buy a pass, redeem at your pace. No subscription.",
  },
];

export default function HomePage() {
  const featured = getFeatured();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-10 pt-12 text-center">
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[600px] -translate-x-1/2 bg-[radial-gradient(ellipse,rgba(196,165,90,0.10),transparent_70%)]" />
        <div className="relative">
          <div className="text-[9px] uppercase tracking-[5px] text-sage-light">
            {SITE.location}
          </div>
          <h1 className="mt-3 font-serif text-[clamp(44px,12vw,76px)] font-light leading-none tracking-[10px] text-gold">
            GOURMET BN
          </h1>
          <p className="mt-3 text-[11px] uppercase tracking-[4px] text-champ-dim">{SITE.tagline}</p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/menu"
              className="rounded-sm border border-gold/40 bg-gold/15 px-6 py-3 text-[11px] font-medium uppercase tracking-[2px] text-gold transition hover:bg-gold/25"
            >
              Order Now
            </Link>
            <Link
              href="/meal-passes"
              className="rounded-sm border border-champagne/20 px-6 py-3 text-[11px] font-medium uppercase tracking-[2px] text-champ-dim transition hover:border-gold/40 hover:text-gold"
            >
              Explore Meal Passes
            </Link>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="flex flex-wrap items-center justify-center border-y border-gold/10 bg-gold/[0.04] py-2.5">
        {TRUST.map((t, i) => (
          <div
            key={t.label}
            className={`flex items-center gap-2 px-5 py-1.5 ${
              i < TRUST.length - 1 ? "border-r border-gold/10" : ""
            }`}
          >
            <span className="text-[9px] uppercase tracking-[1.5px] text-champ-dim">{t.label}</span>
            <span className="text-[9px] font-medium text-gold">{t.val}</span>
          </div>
        ))}
      </div>

      <PageShell className="pb-20">
        {/* FEATURED STRIP */}
        {featured.length > 0 && (
          <section className="pt-8">
            <div className="mb-3 flex items-center gap-2.5 text-[9px] font-medium uppercase tracking-[4px] text-gold">
              Featured
              <span className="h-px flex-1 bg-gold/20" />
            </div>
            <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
              {featured.map((f) => (
                <Link
                  key={f.id}
                  href="/menu"
                  className="flex flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-sm border border-gold/30 bg-gold/[0.05] px-3.5 py-2 transition hover:border-gold hover:bg-gold/15"
                >
                  {f.badge && (
                    <span className="rounded-sm bg-gold px-1.5 py-0.5 text-[7px] font-semibold uppercase tracking-wide text-slate-deep">
                      {f.badge}
                    </span>
                  )}
                  <span className="text-[11px] text-champagne">{f.name}</span>
                  <span className="font-serif text-sm text-gold">{formatPrice(f.price)}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CATEGORY ENTRY CARDS */}
        <section className="grid gap-4 pt-10 md:grid-cols-3">
          {CATEGORIES.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group flex flex-col rounded-lg border border-champagne/10 bg-white/[0.02] p-6 transition hover:border-gold/40 hover:bg-gold/[0.04]"
            >
              <div className="text-[8px] uppercase tracking-[3px] text-sage-light">{c.eyebrow}</div>
              <div className="mt-1 font-serif text-2xl tracking-wide text-champagne">{c.title}</div>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-champ-dim">{c.desc}</p>
              <span className="mt-4 text-[11px] uppercase tracking-[2px] text-gold transition group-hover:translate-x-1">
                Explore →
              </span>
            </Link>
          ))}
        </section>

        {/* MEAL PASS CTA */}
        <section className="mt-10 flex flex-col items-center justify-between gap-4 rounded-lg border border-gold/25 bg-gradient-to-br from-gold/[0.08] to-sage/[0.06] p-8 text-center md:flex-row md:text-left">
          <div>
            <div className="text-[8px] uppercase tracking-[2.5px] text-sage-light">
              Healthier Choices — from $10 / meal
            </div>
            <div className="mt-1 font-serif text-2xl text-champagne">
              Stop Deciding. Start Eating Well.
            </div>
            <p className="mt-1 text-xs text-champ-faint">
              Macro-counted plans · {SITE.deliveryDays} delivery · No daily hassle
            </p>
          </div>
          <Link
            href="/meal-passes"
            className="whitespace-nowrap rounded-sm border border-gold/40 bg-gold/15 px-6 py-3 text-[11px] font-medium uppercase tracking-[2px] text-gold transition hover:bg-gold/25"
          >
            View Meal Passes
          </Link>
        </section>

        {/* LEAD CAPTURE TEASER */}
        <section className="mt-10 rounded-lg border border-champagne/10 bg-white/[0.02] p-8 text-center">
          <div className="font-serif text-2xl text-champagne">Catering or a custom order?</div>
          <p className="mx-auto mt-2 max-w-md text-sm text-champ-dim">
            Tell us what you need and how to reach you — we&apos;ll follow up with availability and
            pricing.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-block rounded-sm border border-gold/40 px-6 py-3 text-[11px] font-medium uppercase tracking-[2px] text-gold transition hover:bg-gold/15"
          >
            Get in Touch
          </Link>
        </section>
      </PageShell>
    </>
  );
}
