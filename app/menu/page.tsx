import type { Metadata } from "next";
import { getAddOns, getAlaCarteMenu } from "@/lib/content";
import { PageHeader, PageShell } from "@/components/brand/Page";
import { CategoryLabel, CategorySection } from "@/components/menu/CategorySection";
import { ItemCard } from "@/components/menu/ItemCard";

export const metadata: Metadata = {
  title: "Ala-Carte Menu",
  description:
    "Chef-prepared bowls, pasta, and protein plates — delivered Mon–Sat across Brunei. Order online and confirm via WhatsApp.",
};

export default function MenuPage() {
  const categories = getAlaCarteMenu();
  const addOns = getAddOns();

  return (
    <PageShell className="pb-32">
      <PageHeader title="Delivery Menu" eyebrow="Ala-Carte" />

      <div className="mb-4 flex items-center gap-2 rounded-sm border border-sage/20 bg-sage/[0.06] px-3.5 py-2.5">
        <span className="live-dot" />
        <span className="text-[10px] text-champ-dim">
          Mon–Sat delivery · Delivery fee calculated at checkout · Pick your sauce under each item
        </span>
      </div>

      {/* Add-ons */}
      <section>
        <CategoryLabel>Enhance Your Meal — Add-ons</CategoryLabel>
        {addOns.map((addon) => (
          <ItemCard
            key={addon.id}
            cartKey={`Add-on: ${addon.name}`}
            item={{
              id: addon.id,
              name: addon.name,
              description: addon.description,
              price: addon.price,
            }}
          />
        ))}
      </section>

      {categories.map((category) => (
        <CategorySection key={category.id} category={category} />
      ))}
    </PageShell>
  );
}
