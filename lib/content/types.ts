/**
 * Content layer types. The menu is DATA, not markup.
 * A future CMS will produce these same shapes — pages won't change.
 */

export type Badge = "New" | "Most Loved" | "Most Popular";

/** A single à-la-carte dish. */
export interface MenuItem {
  /** Stable identifier (used for cart keys and deep links). */
  id: string;
  name: string;
  description: string;
  price: number;
  badge?: Badge;
  /** Optional sauce choices the customer can pick from. */
  sauces?: string[];
}

/** A named group of menu items (e.g. "Poultry", "Seafood"). */
export interface Category {
  id: string;
  label: string;
  items: MenuItem[];
}

/** A meal add-on offered in the cart. */
export interface AddOn {
  id: string;
  name: string;
  description: string;
  price: number;
}

/** A sharing platter — enquiry-based, with lead time + serving size. */
export interface Platter {
  id: string;
  name: string;
  description: string;
  price: number;
  /** e.g. "48hr advance" */
  leadTime: string;
  /** e.g. "Serves 4–6" */
  serves: string;
}

export interface PlatterCategory {
  id: string;
  label: string;
  items: Platter[];
}

/** A purchasable size of a meal pass (one-time, redeemable — NOT a subscription). */
export interface PassSize {
  meals: number;
  price: number;
  perMeal: number;
  /** Optional note e.g. "~1 month". */
  note?: string;
}

export interface MealPass {
  id: string;
  plan: string; // "Plan 01"
  name: string; // "High Protein"
  bestFor: string;
  description: string;
  sizes: PassSize[];
  perks: string[];
  featured?: boolean;
}

/** A featured item surfaced on the landing page / featured strip. */
export interface FeaturedItem {
  id: string;
  name: string;
  price: number;
  badge?: string;
}
