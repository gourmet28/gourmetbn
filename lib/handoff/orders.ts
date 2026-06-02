/**
 * Order handoff. Components call submitOrder(); they don't know or care that it
 * currently opens WhatsApp. To route orders into a database / the OS later, add
 * the destination HERE (e.g. POST /api/orders → DB → OS sync) — pages stay identical.
 * See docs/ARCHITECTURE.md §4.
 */
import { buildOrderLink } from "@/lib/handoff/whatsapp";
import { orderSchema, type Order } from "@/lib/handoff/types";

export function submitOrder(order: Order): void {
  // Validate at the boundary — never send a malformed order downstream.
  const valid = orderSchema.parse(order);

  // --- Destination(s) ---
  // TODAY: hand off to WhatsApp (preserves the existing operational workflow).
  // LATER: also `await fetch("/api/orders", { method: "POST", body: ... })`
  //        with retry/idempotency, then sync to the OS.
  if (typeof window !== "undefined") {
    window.open(buildOrderLink(valid), "_blank");
  }
}
