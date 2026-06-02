"use client";

import { useState } from "react";
import type { MenuItem } from "@/lib/content/types";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/components/cart/CartProvider";

const badgeClasses: Record<string, string> = {
  New: "text-gold border-gold",
  "Most Loved": "text-sage border-sage",
  "Most Popular": "text-gold border-gold",
};

export function ItemCard({ item, cartKey }: { item: MenuItem; cartKey?: string }) {
  const { qtyOf, add, increment, decrement } = useCart();
  const [sauce, setSauce] = useState<string | undefined>(undefined);
  const key = cartKey ?? item.name;
  const qty = qtyOf(key);

  return (
    <div className="flex items-start justify-between gap-3 border-b border-champagne/[0.06] py-3.5 last:border-b-0">
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <span className="text-[13px] leading-snug text-champagne">{item.name}</span>
          {item.badge && (
            <span
              className={`rounded-sm border px-1.5 py-0.5 text-[7px] font-medium uppercase tracking-[1.5px] ${
                badgeClasses[item.badge] ?? "text-sage border-sage"
              }`}
            >
              {item.badge}
            </span>
          )}
        </div>
        <p className="mb-1.5 text-[10px] italic leading-relaxed text-champ-faint">
          {item.description}
        </p>

        {item.sauces && item.sauces.length > 0 && (
          <>
            <span className="mb-1 mt-1.5 block text-[8px] font-medium uppercase tracking-[2px] text-champ-faint">
              Choose Sauce
            </span>
            <div className="flex flex-wrap gap-1.5">
              {item.sauces.map((s) => {
                const selected = s === sauce;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSauce(s)}
                    className={`whitespace-nowrap rounded-sm border px-2.5 py-1 text-[9px] tracking-wide transition ${
                      selected
                        ? "border-gold bg-gold/15 text-gold"
                        : "border-champagne/15 text-champ-dim hover:border-gold/40"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      <div className="flex flex-shrink-0 flex-col items-end gap-2">
        <span className="font-serif text-[17px] text-gold">{formatPrice(item.price)}</span>
        {qty === 0 ? (
          <button
            type="button"
            aria-label={`Add ${item.name}`}
            onClick={() => add(key, item.price, sauce)}
            className="flex h-[30px] w-[30px] items-center justify-center rounded-sm border border-gold/35 text-lg font-light text-gold transition hover:border-gold hover:bg-gold/15"
          >
            +
          </button>
        ) : (
          <div className="flex items-center overflow-hidden rounded-sm border border-gold/35">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => decrement(key)}
              className="flex h-7 w-7 items-center justify-center text-base text-gold transition hover:bg-gold/15"
            >
              −
            </button>
            <span className="min-w-[24px] text-center text-xs text-champagne">{qty}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => increment(key)}
              className="flex h-7 w-7 items-center justify-center text-base text-gold transition hover:bg-gold/15"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
