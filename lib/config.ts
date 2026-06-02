/**
 * Brand constants — single source of truth.
 * Phone/socials/location live here so they're never duplicated across the site.
 */
export const SITE = {
  name: "Gourmet BN",
  tagline: "Chef-prepared meals, delivered across Brunei",
  /** WhatsApp number in international format, no "+" (used for wa.me links). */
  whatsappPhone: "6738692886",
  /** Human-friendly display version. */
  phoneDisplay: "+673 869 2886",
  instagram: "@gourmet_bn",
  instagramUrl: "https://instagram.com/gourmet_bn",
  location: "Bandar Seri Begawan, Brunei",
  since: 2019,
  deliveryDays: "Mon–Sat",
} as const;

export const NAV_LINKS = [
  { href: "/menu", label: "Ala-Carte" },
  { href: "/platters", label: "Sharing Platters" },
  { href: "/meal-passes", label: "Healthier Choices" },
  { href: "/contact", label: "Contact" },
] as const;
