import type { Metadata } from "next";
import { getPlatters } from "@/lib/content";
import { formatWhole } from "@/lib/format";
import { PageHeader, PageShell } from "@/components/brand/Page";
import { CategoryLabel } from "@/components/menu/CategorySection";
import { EnquireButton } from "@/components/menu/EnquireButton";

export const metadata: Metadata = {
  title: "Sharing Platters & Catering",
  description:
    "Grill & roast platters, seafood, charcuterie, pasta trays, and full-service event catering across Brunei. Advance order — enquire via WhatsApp.",
};

export default function PlattersPage() {
  const categories = getPlatters();

  return (
    <PageShell className="pb-32">
      <PageHeader title="Sharing Platters" eyebrow="For the table" />

      {/* Catering banner — top */}
      <div className="rounded-lg border border-gold/25 bg-gradient-to-br from-gold/[0.08] to-sage/[0.06] p-6">
        <div className="text-[8px] uppercase tracking-[2.5px] text-sage-light">
          Corporate &amp; Event Catering
        </div>
        <div className="mt-1 font-serif text-2xl text-champagne">Planning Something Bigger?</div>
        <p className="mt-2 max-w-xl text-xs leading-relaxed text-champ-dim">
          For gatherings of 20 or more, our catering packages offer custom menus, full tray setups,
          and dedicated coordination — all handled for you.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Essential", "Celebration", "Prestige"].map((tier) => (
            <span
              key={tier}
              className="rounded-sm border border-gold/30 px-2.5 py-1 text-[9px] uppercase tracking-wide text-champ-dim"
            >
              {tier}
            </span>
          ))}
        </div>
        <EnquireButton
          kind="catering"
          label="Enquire About Catering"
          className="mt-4 rounded-sm border border-gold/40 bg-gold/15 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[2px] text-gold transition hover:bg-gold/25"
        />
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-sm border border-sage/20 bg-sage/[0.06] px-3.5 py-2.5">
        <span className="live-dot" />
        <span className="text-[10px] text-champ-dim">
          Advance order required · Lead time varies by item · Enquire to confirm your date via WhatsApp
        </span>
      </div>

      {categories.map((category) => (
        <section key={category.id} className="scroll-mt-28">
          <CategoryLabel>{category.label}</CategoryLabel>
          {category.items.map((platter) => (
            <div
              key={platter.id}
              className="flex items-start justify-between gap-3 border-b border-champagne/[0.06] py-3.5 last:border-b-0"
            >
              <div className="min-w-0 flex-1">
                <div className="text-[13px] text-champagne">{platter.name}</div>
                <p className="mb-1.5 mt-1 text-[10px] italic leading-relaxed text-champ-faint">
                  {platter.description}
                </p>
                <div className="text-[9px] uppercase tracking-wide text-sage-light">
                  ⏱ {platter.leadTime} · {platter.serves}
                </div>
              </div>
              <div className="flex flex-shrink-0 flex-col items-end gap-2">
                <span className="font-serif text-[17px] text-gold">
                  {formatWhole(platter.price)}
                </span>
                <EnquireButton
                  kind="platter"
                  name={platter.name}
                  price={platter.price}
                  className="rounded-sm border border-gold/35 px-3 py-1.5 text-[10px] uppercase tracking-wide text-gold transition hover:bg-gold/15"
                />
              </div>
            </div>
          ))}
        </section>
      ))}

      {/* Catering footer card */}
      <div className="mt-10 rounded-lg border border-gold/25 bg-white/[0.02] p-6 text-center">
        <div className="text-[8px] uppercase tracking-[2.5px] text-sage-light">
          Full-Service Catering
        </div>
        <div className="mt-1 font-serif text-2xl text-champagne">We Handle Everything</div>
        <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-champ-dim">
          From office lunches to weddings and corporate dinners — Gourmet BN delivers custom menus
          built around your event, your headcount, and your vision. Trusted by Brunei&apos;s top
          companies since 2019.
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {["Custom Menus", "Full Tray Setup", "20–500 Pax", "Corporate & Private", "Dedicated Coordinator"].map(
            (f) => (
              <span
                key={f}
                className="rounded-sm border border-champagne/10 px-2.5 py-1 text-[9px] uppercase tracking-wide text-champ-dim"
              >
                {f}
              </span>
            ),
          )}
        </div>
        <EnquireButton
          kind="catering"
          label="Get a Catering Quote"
          className="mt-4 rounded-sm border border-gold/40 bg-gold/15 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[2px] text-gold transition hover:bg-gold/25"
        />
      </div>
    </PageShell>
  );
}
