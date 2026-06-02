import type { ReactNode } from "react";

/** Constrains content to a comfortable reading width and applies page padding. */
export function PageShell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-3xl px-5 ${className}`}>{children}</div>;
}

/** The serif panel title + hairline used at the top of each menu section. */
export function PageHeader({ title, eyebrow }: { title: string; eyebrow?: string }) {
  return (
    <header className="flex items-baseline gap-4 pb-4 pt-7">
      <div>
        {eyebrow && (
          <div className="mb-1 text-[9px] uppercase tracking-[4px] text-sage-light">{eyebrow}</div>
        )}
        <h1 className="font-serif text-[28px] uppercase tracking-[4px] text-champagne">{title}</h1>
      </div>
      <span className="hairline flex-1" />
    </header>
  );
}
