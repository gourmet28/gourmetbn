/**
 * Content provider — the ONLY way pages read menu content.
 *
 * Today these read from typed data files. To move to a CMS later, reimplement
 * these same functions against the CMS API; pages and components don't change.
 * See docs/ARCHITECTURE.md §5.
 */
import { addOns, alaCarte } from "@/lib/content/data/alacarte";
import { platters } from "@/lib/content/data/platters";
import { mealPasses } from "@/lib/content/data/passes";
import type {
  AddOn,
  Category,
  FeaturedItem,
  MealPass,
  MenuItem,
  PlatterCategory,
} from "@/lib/content/types";

export function getAlaCarteMenu(): Category[] {
  return alaCarte;
}

export function getAddOns(): AddOn[] {
  return addOns;
}

export function getPlatters(): PlatterCategory[] {
  return platters;
}

export function getMealPasses(): MealPass[] {
  return mealPasses;
}

/** Flat list of every à-la-carte item (used for lookups / featured). */
export function getAllMenuItems(): MenuItem[] {
  return alaCarte.flatMap((c) => c.items);
}

/** Items badged for the homepage featured strip, derived from the menu itself. */
export function getFeatured(): FeaturedItem[] {
  return getAllMenuItems()
    .filter((i) => i.badge)
    .map((i) => ({ id: i.id, name: i.name, price: i.price, badge: i.badge }));
}

export type {
  AddOn,
  Category,
  FeaturedItem,
  MealPass,
  MenuItem,
  PlatterCategory,
} from "@/lib/content/types";
