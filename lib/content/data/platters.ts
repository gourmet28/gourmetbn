import type { PlatterCategory } from "@/lib/content/types";

export const platters: PlatterCategory[] = [
  {
    id: "grill-roast",
    label: "Grill & Roast",
    items: [
      {
        id: "gourmet-mixed-grill",
        name: "The Gourmet Mixed Grill",
        description:
          "grilled lamb, grilled steak, roasted chicken, roasted potatoes & vegetables, chimichurri",
        price: 108,
        leadTime: "48hr advance",
        serves: "Serves 4–6",
      },
      {
        id: "gourmet-surf-turf",
        name: "Gourmet Surf & Turf",
        description:
          "grilled king prawns, seared steak, roasted potatoes & vegetables, chimichurri",
        price: 153,
        leadTime: "48hr advance",
        serves: "Serves 4–6",
      },
      {
        id: "herb-roasted-whole-chicken",
        name: "Herb Roasted Whole Chicken",
        description: "roasted chicken, roasted vegetables, roasted potatoes, in-house made sauce",
        price: 28,
        leadTime: "24hr advance",
        serves: "Serves 2–3",
      },
      {
        id: "angus-tomahawk",
        name: "Angus Tomahawk",
        description:
          "slow-charcoal roasted angus tomahawk, roasted vegetables, beef jus or chimichurri",
        price: 125,
        leadTime: "48hr advance",
        serves: "Serves 2–3",
      },
      {
        id: "herb-rosemary-lamb-shoulder",
        name: "Herb Rosemary Lamb Shoulder",
        description: "marinated lamb shoulder, roasted vegetables, creamed potato or herbed rice",
        price: 90,
        leadTime: "48hr advance",
        serves: "Serves 3–4",
      },
      {
        id: "slow-roast-leg-of-lamb",
        name: "Slow Roast Leg of Lamb",
        description:
          "slow-charcoal roasted whole leg of lamb, roasted vegetables, potato, lamb jus and chimichurri",
        price: 170,
        leadTime: "72hr advance",
        serves: "Serves 6–8",
      },
      {
        id: "braised-lamb-shank-trio",
        name: "Braised Lamb Shank Trio",
        description:
          "three slow-braised lamb shanks, creamed potato, roasted vegetables, lamb jus or chimichurri",
        price: 71,
        leadTime: "48hr advance",
        serves: "Serves 3",
      },
    ],
  },
  {
    id: "seafood-platters",
    label: "Seafood",
    items: [
      {
        id: "ocean-platter",
        name: "The Ocean Platter",
        description:
          "breaded prawns, calamari, cheese baked mussels, baked salmon fillets, special in-house dip",
        price: 125,
        leadTime: "48hr advance",
        serves: "Serves 4–6",
      },
      {
        id: "king-prawn-cocktail",
        name: "King Prawn Cocktail",
        description:
          "whole hot-smoked king prawns, microgreens, house cocktail dip — an elegant centrepiece for any occasion",
        price: 110,
        leadTime: "48hr advance",
        serves: "Serves 4–6",
      },
    ],
  },
  {
    id: "sharing-salads",
    label: "Sharing Salads",
    items: [
      {
        id: "classic-caesar-sharing-salad",
        name: "Classic Caesar Sharing Salad",
        description:
          "romaine, crunchy croutons, parmesan, grilled chicken breast slices, creamy caesar dressing",
        price: 38,
        leadTime: "24hr advance",
        serves: "Serves 4–6",
      },
      {
        id: "citrus-salmon-avocado-salad",
        name: "Citrus Salmon & Avocado Salad",
        description:
          "mixed greens, avocado, cherry tomatoes, red onion, capers, in-house dill & lemon dressing",
        price: 53,
        leadTime: "24hr advance",
        serves: "Serves 4–6",
      },
      {
        id: "lemon-herb-couscous-salad",
        name: "Lemon Herb Couscous Salad",
        description:
          "fluffy couscous, cherry tomatoes, corn, red onion, crumbled feta, zesty lemon herb vinaigrette",
        price: 42,
        leadTime: "24hr advance",
        serves: "Serves 4–6",
      },
    ],
  },
  {
    id: "pasta-trays",
    label: "Pasta by Trays",
    items: [
      {
        id: "seafood-marinara-tray",
        name: "Seafood Marinara Tray",
        description: "pasta, prawns, calamari, mussels, rich marinara sauce",
        price: 80,
        leadTime: "48hr advance",
        serves: "Serves 8–10",
      },
      {
        id: "basil-pesto-pasta-tray",
        name: "Basil Pesto Pasta Tray",
        description: "pasta, in-house basil pesto, parmesan, toasted nuts, chicken or smoked salmon",
        price: 71,
        leadTime: "48hr advance",
        serves: "Serves 8–10",
      },
      {
        id: "gourmet-beef-lasagna-tray",
        name: "Gourmet Beef Lasagna Tray",
        description: "layered pasta, rich meat sauce, creamy bechamel",
        price: 70,
        leadTime: "48hr advance",
        serves: "Serves 8–10",
      },
      {
        id: "creamy-alfredo-tray",
        name: "Creamy Alfredo Tray",
        description: "pasta, rich creamy alfredo sauce, parmesan & fresh parsley",
        price: 62,
        leadTime: "48hr advance",
        serves: "Serves 8–10",
      },
      {
        id: "aglio-olio-pasta-tray",
        name: "Aglio Olio Pasta Tray",
        description:
          "pasta, sautéed garlic, chilli flakes, cherry tomatoes, chicken or smoked salmon",
        price: 62,
        leadTime: "48hr advance",
        serves: "Serves 8–10",
      },
      {
        id: "herb-garlic-pasta-tray",
        name: "Herb Garlic Pasta Tray",
        description: "pasta, fresh herbs, cherry tomatoes, lemon zest, chicken or smoked salmon",
        price: 62,
        leadTime: "48hr advance",
        serves: "Serves 8–10",
      },
    ],
  },
  {
    id: "charcuterie",
    label: "Charcuterie",
    items: [
      {
        id: "grand-charcuterie-board",
        name: "The Grand Charcuterie Board",
        description:
          "assorted cheese, smoked salmon, fresh fruits, crackers, soft bread, nuts and two dips",
        price: 116,
        leadTime: "24hr advance",
        serves: "Serves 6–8",
      },
      {
        id: "charcuterie-cups",
        name: "Charcuterie Cups (Set of 6)",
        description:
          "six individual charcuterie cups, each $7.33 — perfect for sharing tables or gifting",
        price: 44,
        leadTime: "24hr advance",
        serves: "Set of 6",
      },
      {
        id: "gourmet-gift-box",
        name: "The Gourmet Gift Box",
        description:
          "assorted cheese, fruits, cold cuts, smoked salmon, dark chocolate, crunchy pretzels, dipping sauce",
        price: 35,
        leadTime: "24hr advance",
        serves: "1 person",
      },
    ],
  },
];
