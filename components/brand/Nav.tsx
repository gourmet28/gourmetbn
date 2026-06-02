"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE } from "@/lib/config";
import { useCart } from "@/components/cart/CartProvider";

export function Nav() {
  const { count, toggle } = useCart();
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex h-[60px] items-center justify-between border-b border-gold/20 bg-slate-deep/95 px-5 backdrop-blur-md">
      <Link href="/" className="font-serif text-[22px] tracking-[8px] text-gold">
        {SITE.name.toUpperCase()}
      </Link>

      <div className="hidden items-center gap-7 md:flex">
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[10px] uppercase tracking-[2px] transition ${
                active ? "text-gold" : "text-champ-dim hover:text-champagne"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      <button
        type="button"
        onClick={toggle}
        className="flex items-center gap-2 rounded-sm border border-gold/35 bg-gold/15 px-3.5 py-2 transition hover:bg-gold/25"
        aria-label="Open your order"
      >
        <span className="text-[10px] font-medium uppercase tracking-[2px] text-gold">Order</span>
        {count > 0 && (
          <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-gold text-[10px] font-semibold text-slate-deep">
            {count}
          </span>
        )}
      </button>
    </nav>
  );
}
