"use client";

import { useState } from "react";
import { submitLead } from "@/lib/handoff/leads";

const INTERESTS = ["Ala-Carte Delivery", "Sharing Platters", "Meal Passes", "Catering", "Other"];

export function LeadForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [interest, setInterest] = useState(INTERESTS[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const result = await submitLead({
      name,
      contact,
      interest,
      message: message || undefined,
      source: "contact-page",
    });
    if (result.ok) {
      setStatus("done");
      setName("");
      setContact("");
      setMessage("");
    } else {
      setStatus("error");
      setError(result.error ?? "Something went wrong.");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-lg border border-sage/30 bg-sage/[0.06] p-8 text-center">
        <div className="font-serif text-2xl text-champagne">Thank you</div>
        <p className="mt-2 text-sm text-champ-dim">
          We&apos;ve received your details and will be in touch shortly.
        </p>
      </div>
    );
  }

  const fieldClass =
    "w-full rounded-sm border border-champagne/15 bg-white/[0.03] px-4 py-3 text-sm text-champagne placeholder:text-champ-faint/60 outline-none transition focus:border-gold/50";

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input
        className={fieldClass}
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        className={fieldClass}
        placeholder="Phone or email"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        required
      />
      <select
        className={`${fieldClass} appearance-none`}
        value={interest}
        onChange={(e) => setInterest(e.target.value)}
      >
        {INTERESTS.map((i) => (
          <option key={i} value={i} className="bg-slate text-champagne">
            {i}
          </option>
        ))}
      </select>
      <textarea
        className={`${fieldClass} min-h-24 resize-y`}
        placeholder="Anything you'd like us to know? (optional)"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      {status === "error" && <p className="text-xs text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-sm border border-gold/40 bg-gold/15 py-3.5 text-[11px] font-medium uppercase tracking-[2px] text-gold transition hover:bg-gold/25 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
