import type { Metadata } from "next";
import { SITE } from "@/lib/config";
import { buildGeneralLink } from "@/lib/handoff/whatsapp";
import { PageHeader, PageShell } from "@/components/brand/Page";
import { LeadForm } from "@/components/lead/LeadForm";

export const metadata: Metadata = {
  title: "Contact & Enquiries",
  description: `Get in touch with ${SITE.name} in ${SITE.location}. Enquire about delivery, sharing platters, catering, or meal passes.`,
};

export default function ContactPage() {
  return (
    <PageShell className="pb-32">
      <PageHeader title="Get in Touch" eyebrow="Contact & Enquiries" />

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="text-sm leading-relaxed text-champ-dim">
            Tell us what you&apos;re after and the best way to reach you — we&apos;ll follow up with
            availability, pricing, and the next steps. For the fastest response, message us directly
            on WhatsApp.
          </p>

          <div className="mt-6 space-y-3 text-[13px]">
            <a
              href={buildGeneralLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-sm border border-gold/30 bg-gold/[0.06] px-4 py-3 text-gold transition hover:bg-gold/15"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884" />
              </svg>
              {SITE.phoneDisplay}
            </a>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-sm border border-champagne/15 px-4 py-3 text-champ-dim transition hover:border-gold/40 hover:text-gold"
            >
              {SITE.instagram}
            </a>
            <div className="rounded-sm border border-champagne/10 px-4 py-3 text-champ-faint">
              {SITE.location} · Delivery {SITE.deliveryDays}
            </div>
          </div>
        </div>

        <div>
          <div className="mb-3 text-[9px] uppercase tracking-[3px] text-sage-light">
            Send an enquiry
          </div>
          <LeadForm />
        </div>
      </div>
    </PageShell>
  );
}
