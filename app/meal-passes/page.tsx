import type { Metadata } from "next";
import { getMealPasses } from "@/lib/content";
import { PageShell } from "@/components/brand/Page";
import { PassCard } from "@/components/passes/PassCard";

export const metadata: Metadata = {
  title: "Healthier Choices — Meal Passes",
  description:
    "Macro-counted, chef-prepared meal passes delivered Mon–Sat across Brunei. Buy a 10, 20, or 40-meal pass and redeem at your pace. No subscription.",
};

export default function MealPassesPage() {
  const passes = getMealPasses();

  return (
    <PageShell className="pb-32 pt-7">
      {/* Hero */}
      <div className="rounded-2xl border border-gold/20 bg-gradient-to-b from-gold/[0.08] to-transparent p-8 text-center">
        <div className="text-[9px] uppercase tracking-[4px] text-sage-light">
          Healthier Choices — Delivered
        </div>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-gold">
          Stop Deciding.
          <br />
          <em className="text-champagne">Start Eating Well.</em>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-champ-dim">
          Every meal macro-counted, chef-prepared, and delivered to your door. No meal planning. No
          guesswork. Just food that works for your goals.
        </p>
        <div className="mt-6 flex justify-center gap-8">
          {[
            { val: "$10", label: "From / meal" },
            { val: "Mon–Sat", label: "Delivery" },
            { val: "3", label: "Plans" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center">
              <span className="font-serif text-2xl text-gold">{s.val}</span>
              <span className="text-[8px] uppercase tracking-wider text-champ-faint">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Savings strip */}
      <div className="mt-4 flex items-center gap-2.5 rounded-sm border border-sage/20 bg-sage/[0.06] px-4 py-3">
        <span className="live-dot" />
        <p className="text-[11px] leading-relaxed text-champ-dim">
          <strong className="text-champagne">Buy a pass, redeem at your pace.</strong> A 20-meal
          pass covers a month of weekday meals — no per-order fees, no daily decisions, no
          subscription.
        </p>
      </div>

      {/* Plans */}
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {passes.map((pass) => (
          <PassCard key={pass.id} pass={pass} />
        ))}
      </div>

      <p className="mt-6 text-center text-[11px] text-champ-faint">
        Passes are one-time purchases redeemed over time — not a recurring subscription.
      </p>
    </PageShell>
  );
}
