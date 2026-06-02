"use client";

import { useState } from "react";
import type { MealPass } from "@/lib/content/types";
import { formatWhole } from "@/lib/format";
import { buildPassEnquiryLink } from "@/lib/handoff/whatsapp";

export function PassCard({ pass }: { pass: MealPass }) {
  const [selected, setSelected] = useState<number>(1); // default to middle (20 meals)

  return (
    <div
      className={`relative flex flex-col rounded-lg border p-6 ${
        pass.featured
          ? "border-gold/50 bg-gradient-to-b from-gold/[0.08] to-transparent"
          : "border-champagne/10 bg-white/[0.02]"
      }`}
    >
      {pass.featured && (
        <span className="absolute -top-2.5 left-6 rounded-sm bg-gold px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[1.5px] text-slate-deep">
          Most Popular
        </span>
      )}

      <div className="mb-1 text-[9px] uppercase tracking-[3px] text-champ-faint">{pass.plan}</div>
      <div className="font-serif text-2xl tracking-wide text-champagne">{pass.name}</div>
      <div className="mt-1 text-[10px] italic text-sage-light">{pass.bestFor}</div>
      <p className="mt-3 text-xs leading-relaxed text-champ-dim">{pass.description}</p>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {pass.sizes.map((size, i) => {
          const active = selected === i;
          return (
            <button
              key={size.meals}
              type="button"
              onClick={() => setSelected(i)}
              className={`flex flex-col items-center rounded-md border px-2 py-3 text-center transition ${
                active
                  ? "border-gold bg-gold/15"
                  : "border-champagne/10 hover:border-gold/40"
              }`}
            >
              <span className="font-serif text-xl text-champagne">{size.meals}</span>
              <span className="text-[8px] uppercase tracking-wider text-champ-faint">Meals</span>
              <span className="mt-1 font-serif text-base text-gold">{formatWhole(size.price)}</span>
              <span className="text-[8px] text-champ-faint">{formatWhole(size.perMeal)} / meal</span>
              {size.note && (
                <span className="mt-0.5 text-[7px] uppercase tracking-wide text-sage-light">
                  {size.note}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {pass.perks.map((perk) => (
          <span
            key={perk}
            className="rounded-sm border border-champagne/10 px-2 py-1 text-[8px] uppercase tracking-wide text-champ-dim"
          >
            {perk}
          </span>
        ))}
      </div>

      <a
        href={buildPassEnquiryLink(pass.name)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 block rounded-sm border border-gold/40 bg-gold/15 py-3 text-center text-[11px] font-medium uppercase tracking-[2px] text-gold transition hover:bg-gold/25"
      >
        Get Started via WhatsApp
      </a>
    </div>
  );
}
