"use client";

import { getAddOns } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/components/cart/CartProvider";

const TIMINGS = ["Lunch", "Dinner"];
const DAYS = ["Today", "Tomorrow", "Specify in chat"];

export function CartDrawer() {
  const {
    lines,
    total,
    isOpen,
    schedule,
    close,
    qtyOf,
    add,
    remove,
    setSchedule,
    checkout,
  } = useCart();

  const addOns = getAddOns();
  const hasRealItem = lines.some((l) => !l.name.startsWith("Add-on:"));

  return (
    <>
      {/* Overlay */}
      <div
        onClick={close}
        className={`fixed inset-0 z-[60] bg-black/60 transition-opacity ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden
      />

      {/* Drawer */}
      <aside
        className={`fixed inset-x-0 bottom-0 z-[70] mx-auto max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border-t border-gold/25 bg-slate px-5 pb-6 pt-3 shadow-2xl transition-transform sm:bottom-4 sm:rounded-2xl ${
          isOpen ? "translate-y-0" : "translate-y-full"
        }`}
        role="dialog"
        aria-label="Your order"
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-champagne/20" />
        <h2 className="font-serif text-2xl tracking-wide text-champagne">Your Order</h2>

        {lines.length === 0 ? (
          <p className="py-10 text-center text-sm leading-relaxed text-champ-faint">
            Your order is empty.
            <br />
            Add items from the menu.
          </p>
        ) : (
          <>
            <div className="mt-4 divide-y divide-champagne/[0.06]">
              {lines.map((l) => (
                <div key={l.name} className="flex items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] text-champagne">{l.name}</div>
                    {l.sauce && <div className="text-[10px] text-champ-faint">{l.sauce}</div>}
                  </div>
                  <span className="text-xs text-champ-dim">×{l.qty}</span>
                  <span className="font-serif text-sm text-gold">
                    {formatPrice(l.qty * l.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => remove(l.name)}
                    aria-label={`Remove ${l.name}`}
                    className="text-lg leading-none text-champ-faint transition hover:text-gold"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            {hasRealItem && (
              <div className="mt-4">
                <div className="mb-2 text-[9px] font-medium uppercase tracking-[3px] text-gold">
                  Add to your order
                </div>
                <div className="flex flex-wrap gap-2">
                  {addOns.map((a) => {
                    const key = `Add-on: ${a.name}`;
                    const inCart = qtyOf(key) > 0;
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => (inCart ? remove(key) : add(key, a.price))}
                        className={`flex items-center gap-2 rounded-sm border px-3 py-1.5 text-[10px] transition ${
                          inCart
                            ? "border-gold bg-gold/15 text-gold"
                            : "border-champagne/15 text-champ-dim hover:border-gold/40"
                        }`}
                      >
                        <span>{inCart ? "✓" : "+"} {a.name.replace("Extra ", "Extra ")}</span>
                        <span className="text-gold">+{formatPrice(a.price)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {hasRealItem && (
              <div className="mt-5">
                <div className="mb-2 text-[9px] font-medium uppercase tracking-[3px] text-champ-faint">
                  Timing
                </div>
                <div className="flex gap-2">
                  {TIMINGS.map((t) => (
                    <ScheduleButton
                      key={t}
                      label={t}
                      active={schedule.timing === t}
                      onClick={() => setSchedule("timing", t)}
                    />
                  ))}
                </div>
                <div className="mb-2 mt-3 text-[9px] font-medium uppercase tracking-[3px] text-champ-faint">
                  Day
                </div>
                <div className="flex flex-wrap gap-2">
                  {DAYS.map((d) => (
                    <ScheduleButton
                      key={d}
                      label={d === "Specify in chat" ? "Other" : d}
                      active={schedule.day === d}
                      onClick={() => setSchedule("day", d)}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-gold/15 pt-4">
              <span className="text-[10px] uppercase tracking-[3px] text-champ-faint">Total</span>
              <span className="font-serif text-2xl text-gold">{formatPrice(total)}</span>
            </div>
            <p className="mt-1 text-right text-[10px] text-champ-faint">
              + delivery fee calculated at checkout
            </p>

            <button
              type="button"
              onClick={checkout}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-sm bg-[#25D366] py-3.5 text-sm font-medium text-slate-deep transition hover:brightness-105"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Order via WhatsApp
            </button>
            <p className="mt-2 text-center text-[10px] text-champ-faint">
              We&apos;ll confirm your order and delivery details via WhatsApp
            </p>
          </>
        )}
      </aside>
    </>
  );
}

function ScheduleButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-sm border px-3.5 py-2 text-[11px] tracking-wide transition ${
        active
          ? "border-gold bg-gold/15 text-gold"
          : "border-champagne/15 text-champ-dim hover:border-gold/40"
      }`}
    >
      {label}
    </button>
  );
}
