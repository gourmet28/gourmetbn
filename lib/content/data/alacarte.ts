import type { AddOn, Category } from "@/lib/content/types";

export const addOns: AddOn[] = [
  {
    id: "addon-protein",
    name: "Extra Protein Portion",
    description: "Additional serving of your meal's protein — chicken, beef, or fish",
    price: 3.0,
  },
  {
    id: "addon-sauce",
    name: "Extra Sauce",
    description: "Chimichurri, teriyaki, honey mustard, garlic yogurt or salsa",
    price: 1.5,
  },
  {
    id: "addon-side",
    name: "Extra Side",
    description: "Garlic rice, roasted vegetables, slaw, or sweet potato fries",
    price: 2.5,
  },
];

export const alaCarte: Category[] = [
  {
    id: "poultry",
    label: "Poultry",
    items: [
      {
        id: "herb-grilled-chicken-bowl",
        name: "Herb Grilled Chicken Bowl",
        description: "grilled chicken breast, garlic rice, roasted vegetables, soft-boiled egg",
        price: 8.9,
        sauces: ["Teriyaki", "Chimichurri"],
      },
      {
        id: "panko-crusted-chicken",
        name: "Panko Crusted Chicken",
        description: "panko crusted chicken, cabbage slaw, garlic rice",
        price: 7.9,
        sauces: ["Lemon Mayo", "Sriracha Mayo"],
      },
      {
        id: "smoky-chicken-burrito-bowl",
        name: "Smoky Chicken Burrito Bowl",
        description: "smoky spiced chicken, charred corn, garlic rice, salsa, garlic yogurt",
        price: 8.9,
      },
      {
        id: "baked-chicken-sweet-potato-fries",
        name: "Baked Chicken & Sweet Potato Fries",
        description: "baked chicken, sweet potato fries, roasted vegetables, slaw",
        price: 9.9,
        sauces: ["Teriyaki", "Salsa", "Honey Mustard"],
      },
      {
        id: "lemon-herb-chicken-caulirice",
        name: "Lemon Herb Chicken with Caulirice",
        description:
          "baked chicken breast, cauliflower rice, roasted vegetables, slaw, soft-boiled egg",
        price: 8.9,
        sauces: ["Chimichurri", "Salsa"],
      },
    ],
  },
  {
    id: "meat",
    label: "Meat",
    items: [
      {
        id: "garlic-beef-don",
        name: "Garlic Beef Don",
        description: "beef slices, garlic rice, edamame, slaw, soft-boiled egg",
        price: 11.9,
        sauces: ["Teriyaki", "Honey BBQ"],
      },
      {
        id: "smoky-beef-burrito-bowl",
        name: "Smoky Beef Burrito Bowl",
        description: "smoky spiced beef, charred corn, garlic rice, salsa, garlic yogurt",
        price: 9.9,
      },
      {
        id: "flank-steak-garden-bowl",
        name: "Flank Steak Garden Bowl",
        description:
          "beef slices, garden salad, soft-boiled egg, roasted sesame drizzle, extra roasted vegetables",
        price: 8.9,
        sauces: ["Honey Mustard", "Garlic Yogurt"],
      },
      {
        id: "premium-flank-steak-bowl",
        name: "Premium Flank Steak Bowl",
        description: "grilled flank steak, charred corn, roasted vegetables, garlic rice",
        price: 13.9,
        sauces: ["Chimichurri", "Beef Jus"],
      },
      {
        id: "seoul-beef-bowl",
        name: "Seoul Beef Bowl",
        description: "beef bites, garlic rice, edamame, slaw, sesame seeds, honey bbq sauce",
        price: 11.9,
        badge: "New",
      },
    ],
  },
  {
    id: "seafood",
    label: "Seafood",
    items: [
      {
        id: "baked-salmon-bowl",
        name: "Baked Salmon Bowl",
        description: "baked salmon, rice, slaw, soft-boiled egg, roasted vegetables",
        price: 11.9,
        badge: "Most Loved",
        sauces: ["Teriyaki", "Chimichurri", "Honey Dijon"],
      },
      {
        id: "seared-tuna-bowl",
        name: "Seared Tuna Bowl",
        description: "seared tuna, rice, slaw, soft-boiled egg, roasted vegetables",
        price: 11.9,
        sauces: ["Teriyaki", "Honey Dijon"],
      },
      {
        id: "chimichurri-mackerel-bowl",
        name: "Chimichurri Mackerel Bowl",
        description:
          "grilled mackerel with house chimichurri, garlic rice, slaw, roasted vegetables",
        price: 9.9,
      },
      {
        id: "garlic-butter-prawn-bowl",
        name: "Garlic Butter Prawn Bowl",
        description: "garlic butter prawns, rice, slaw, roasted vegetables",
        price: 9.9,
        sauces: ["Lemon Herb Drizzle", "Chimichurri"],
      },
    ],
  },
  {
    id: "pasta",
    label: "Pasta",
    items: [
      {
        id: "basil-pesto-chicken-linguine",
        name: "Basil Pesto Chicken Linguine",
        description: "linguine, in-house basil pesto, grilled chicken, parmesan",
        price: 10.9,
      },
      {
        id: "basil-pesto-salmon-linguine",
        name: "Basil Pesto Salmon Linguine",
        description: "linguine, in-house basil pesto, flaky salmon, parmesan",
        price: 11.9,
      },
      {
        id: "creamy-carbonara",
        name: "Creamy Carbonara",
        description: "linguine, chicken, parmesan, creamy carbonara sauce",
        price: 11.9,
      },
      {
        id: "aglio-olio-chicken",
        name: "Aglio Olio Chicken",
        description: "linguine, garlic, olive oil, chilli flakes, chicken",
        price: 10.9,
      },
      {
        id: "aglio-olio-salmon",
        name: "Aglio Olio Salmon",
        description: "linguine, garlic, olive oil, chilli flakes, flaky salmon",
        price: 11.9,
      },
      {
        id: "panko-chicken-aglio-olio",
        name: "Panko Chicken Aglio Olio",
        description:
          "linguine, garlic, olive oil, chilli flakes, panko crusted chicken, parmesan",
        price: 11.9,
        badge: "New",
      },
    ],
  },
];
