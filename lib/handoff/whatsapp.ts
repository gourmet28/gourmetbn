/**
 * WhatsApp deep-link builders. The ONLY place wa.me URLs are constructed.
 * Components never build these inline — they call the functions in orders.ts.
 */
import { SITE } from "@/lib/config";
import { formatPrice } from "@/lib/format";
import type { Order } from "@/lib/handoff/types";

function waLink(message: string): string {
  return `https://wa.me/${SITE.whatsappPhone}?text=${encodeURIComponent(message)}`;
}

export function buildOrderLink(order: Order): string {
  let msg = "Hello Gourmet BN! I would like to place an order:\n\n";
  for (const item of order.items) {
    msg += `• ${item.name} ×${item.qty} — ${formatPrice(item.qty * item.price)}`;
    if (item.sauce) msg += ` (${item.sauce})`;
    msg += "\n";
  }
  msg += `\nOrder Total: ${formatPrice(order.total)}\n(+ delivery fee to be confirmed)`;
  if (order.timing || order.day) {
    msg += "\n\nDelivery Preference:";
    if (order.timing) msg += `\nTiming: ${order.timing}`;
    if (order.day) msg += `\nDay: ${order.day}`;
  }
  msg += "\n\nPlease confirm my order. Thank you!";
  return waLink(msg);
}

export function buildPlatterEnquiryLink(name: string, price: number): string {
  return waLink(
    `Hello Gourmet BN! I'd like to enquire about the *${name}* ($${price}).\n\nCould you please share availability and lead time? Thank you!`,
  );
}

export function buildCateringEnquiryLink(): string {
  return waLink(
    "Hello Gourmet BN! I'd like to enquire about your *Corporate & Event Catering* packages.\n\nCould you please share more details on your tiers, pricing, and availability? Thank you!",
  );
}

export function buildPassEnquiryLink(plan: string): string {
  return waLink(
    `Hello Gourmet BN! I'm interested in the *${plan} Meal Pass*.\n\nCould you share more details and how to get started? Thank you!`,
  );
}

export function buildGeneralLink(message?: string): string {
  return waLink(message ?? "Hello Gourmet BN!");
}
