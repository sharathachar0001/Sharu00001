"use client";

import { useState } from "react";
import { Button } from "@/components/Button";

const inputCls =
  "w-full border border-ink/25 bg-transparent px-4 py-3 text-sm outline-none focus:border-bronze";

const eventOptions = ["Haldi", "Mehndi", "Sangeet", "Wedding", "Reception", "Pre-wedding"];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      whatsapp: data.get("whatsapp"),
      email: data.get("email"),
      weddingDate: data.get("weddingDate"),
      venueCity: data.get("venueCity"),
      events: data.getAll("events"),
      coverage: data.get("coverage"),
      budgetRange: data.get("budgetRange"),
      message: data.get("message"),
    };
    try {
      const res = await fetch("/api/inquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Something went wrong. Please try again.");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-bronze/40 bg-charcoal p-10 text-ivory">
        <h2 className="font-display text-3xl">Thank you — we&apos;ve got it.</h2>
        <p className="mt-4 text-taupe">
          Your inquiry is on its way. We&apos;ll reply within a day or two. For anything urgent, message us on WhatsApp.
        </p>
        <button className="mt-6 text-xs uppercase tracking-[0.2em] text-bronze" onClick={() => setStatus("idle")}>
          Send another →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <input name="name" required placeholder="Your name *" className={inputCls} />
        <input name="whatsapp" required placeholder="WhatsApp number *" className={inputCls} />
        <input name="email" type="email" required placeholder="Email *" className={inputCls} />
        <input name="venueCity" placeholder="Venue / city" className={inputCls} />
        <input name="weddingDate" type="text" placeholder="Wedding date(s)" className={inputCls} />
        <select name="coverage" defaultValue="" required className={inputCls}>
          <option value="" disabled>Coverage *</option>
          <option>Film</option>
          <option>Photo</option>
          <option>Both</option>
        </select>
      </div>

      <fieldset>
        <legend className="text-xs uppercase tracking-[0.2em] text-ink/60">Events</legend>
        <div className="mt-3 flex flex-wrap gap-4">
          {eventOptions.map((ev) => (
            <label key={ev} className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="events" value={ev} className="accent-bronze" />
              {ev}
            </label>
          ))}
        </div>
      </fieldset>

      <select name="budgetRange" defaultValue="" className={inputCls}>
        <option value="" disabled>Budget range</option>
        <option>Under ₹1L</option>
        <option>₹1L – ₹2.5L</option>
        <option>₹2.5L – ₹5L</option>
        <option>₹5L+</option>
      </select>

      <textarea name="message" rows={4} placeholder="Tell us about your wedding" className={inputCls} />

      {status === "error" && <p className="text-sm text-bronze">{error}</p>}

      <Button type="submit" variant="primary" className="w-full sm:w-auto" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send inquiry"}
      </Button>
    </form>
  );
}
