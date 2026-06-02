/**
 * Lead handoff. Components call submitLead(); the destination lives behind the
 * /api/leads route so we can later persist to a Google Sheet / database without
 * touching any form component. See docs/ARCHITECTURE.md §4.
 */
import { leadSchema, type Lead } from "@/lib/handoff/types";

export interface LeadResult {
  ok: boolean;
  error?: string;
}

export async function submitLead(lead: Lead): Promise<LeadResult> {
  const parsed = leadSchema.safeParse(lead);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid details" };
  }

  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });
    if (!res.ok) return { ok: false, error: "Something went wrong. Please try again." };
    return { ok: true };
  } catch {
    return { ok: false, error: "Network error. Please try again." };
  }
}
