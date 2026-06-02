import type { Category } from "@/lib/content/types";
import { ItemCard } from "@/components/menu/ItemCard";

/** Small uppercase category divider with a trailing hairline. */
export function CategoryLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 pb-2 pt-[18px] text-[9px] font-medium uppercase tracking-[4px] text-sage-light">
      {children}
      <span className="h-px flex-1 bg-sage/20" />
    </div>
  );
}

export function CategorySection({ category }: { category: Category }) {
  return (
    <section id={category.id} className="scroll-mt-28">
      <CategoryLabel>{category.label}</CategoryLabel>
      <div>
        {category.items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
