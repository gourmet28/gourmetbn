/**
 * Canonical Order / Lead shapes for the handoff layer, validated with Zod.
 * Everything that leaves the app (to WhatsApp now, a DB/OS later) is one of these.
 */
import { z } from "zod";

export const orderItemSchema = z.object({
  name: z.string(),
  qty: z.number().int().positive(),
  price: z.number().nonnegative(),
  sauce: z.string().optional(),
});
export type OrderItem = z.infer<typeof orderItemSchema>;

export const orderSchema = z.object({
  items: z.array(orderItemSchema).min(1),
  total: z.number().nonnegative(),
  timing: z.string().optional(),
  day: z.string().optional(),
});
export type Order = z.infer<typeof orderSchema>;

export const leadSchema = z.object({
  name: z.string().min(1, "Please enter your name"),
  contact: z.string().min(3, "Please enter a phone or email"),
  /** Where the lead came from / what they're interested in. */
  interest: z.string().optional(),
  message: z.string().optional(),
  source: z.string().optional(),
});
export type Lead = z.infer<typeof leadSchema>;
