import type { MealPass } from "@/lib/content/types";

/**
 * Healthier Choices = redeemable MEAL PASSES (one-time purchase, redeemed over time).
 * Deliberately NOT subscriptions — see docs/DECISIONS.md ADR-005.
 */
export const mealPasses: MealPass[] = [
  {
    id: "high-protein",
    plan: "Plan 01",
    name: "High Protein",
    bestFor: "Best for: gym-goers & active lifestyles",
    description:
      "High-protein, macro-counted meals engineered for muscle growth and performance. Every meal hits generous protein targets to keep you fuelled and on track.",
    featured: true,
    sizes: [
      { meals: 10, price: 120, perMeal: 12 },
      { meals: 20, price: 240, perMeal: 12, note: "~1 month" },
      { meals: 40, price: 480, perMeal: 12, note: "~2 months" },
    ],
    perks: ["Mon–Sat Delivery", "Macro-Counted", "Rotating Menu", "High Protein"],
  },
  {
    id: "keto",
    plan: "Plan 02",
    name: "Keto",
    bestFor: "Best for: fat loss & metabolic health",
    description:
      "Low-carb, high-fat meals crafted to keep you in ketosis. Every ingredient chosen to support fat burning while keeping meals satisfying and flavourful.",
    sizes: [
      { meals: 10, price: 110, perMeal: 11 },
      { meals: 20, price: 220, perMeal: 11, note: "~1 month" },
      { meals: 40, price: 440, perMeal: 11, note: "~2 months" },
    ],
    perks: ["Mon–Sat Delivery", "Low Carb", "Macro-Counted", "Keto-Friendly"],
  },
  {
    id: "balance",
    plan: "Plan 03",
    name: "Balance",
    bestFor: "Best for: everyday healthy eating",
    description:
      "Well-rounded, macro-counted meals for a sustainable healthy lifestyle. No restrictions, no extremes — just consistently good food that makes healthy eating effortless.",
    sizes: [
      { meals: 10, price: 100, perMeal: 10 },
      { meals: 20, price: 200, perMeal: 10, note: "~1 month" },
      { meals: 40, price: 400, perMeal: 10, note: "~2 months" },
    ],
    perks: ["Mon–Sat Delivery", "Balanced Macros", "Rotating Menu", "No Restrictions"],
  },
];
