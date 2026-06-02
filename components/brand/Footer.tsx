import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/config";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-gold/15 bg-slate-deep px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="font-serif text-lg tracking-[6px] text-gold">{SITE.name.toUpperCase()}</div>
        <p className="mt-2 max-w-md text-xs leading-relaxed text-champ-faint">
          Chef-prepared meals, sharing platters, and macro-counted meal passes — delivered across
          Brunei since {SITE.since}.
        </p>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[10px] uppercase tracking-[2px] text-champ-dim transition hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-champ-faint">
          <a href={`https://wa.me/${SITE.whatsappPhone}`} className="hover:text-gold">
            {SITE.phoneDisplay}
          </a>
          <span className="opacity-40">·</span>
          <a href={SITE.instagramUrl} className="hover:text-gold">
            {SITE.instagram}
          </a>
          <span className="opacity-40">·</span>
          <span>{SITE.location}</span>
        </div>
      </div>
    </footer>
  );
}
