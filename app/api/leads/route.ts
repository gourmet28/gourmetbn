/**
 * Lead intake endpoint — STUB (Phase 4).
 *
 * Validates the lead and logs it. This is the single place to later:
 *   - append a row to a Google Sheet, and/or
 *   - insert into a database, and/or
 *   - ping Telegram/WhatsApp.
 * No form/component changes are needed when that's added. See docs/DECISIONS.md ADR-006.
 */
import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/handoff/types";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid lead" },
      { status: 422 },
    );
  }

  // TODO (Phase 5): persist to Google Sheet / DB + notify. For now, log server-side.
  console.info("[lead] captured", { ...parsed.data, at: new Date().toISOString() });

  return NextResponse.json({ ok: true });
}
