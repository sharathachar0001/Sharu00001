"use client";

import { useState } from "react";
import { Button } from "@/components/Button";

const inputCls =
  "w-full border border-taupe/40 bg-transparent px-4 py-3 text-sm outline-none focus:border-bronze";

const eventOptions = ["Wedding", "Reception", "Engagement", "Pre-wedding", "Haldi / Mehendi"];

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
      partnerName: data.get("partnerName"),
      email: data.get("email"),
      phone: data.get("phone"),
      weddingDate: data.get("weddingDate"),
      cityVenue: data.get("cityVenue"),
      events: data.getAll("events"),
      services: data.get("services"),
      budget: data.get("budget"),
      heardFrom: data.get("heardFrom"),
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
        <input name="partnerName" placeholder="Partner's name" className={inputCls} />
        <input name="email" type="email" required placeholder="Email *" className={inputCls} />
        <input name="phone" required placeholder="Phone / WhatsApp *" className={inputCls} />
        <input name="weddingDate" type="date" aria-label="Wedding date" className={inputCls} />
        <input name="cityVenue" placeholder="City / venue" className={inputCls} />
      </div>

      <fieldset>
        <legend className="text-xs uppercase tracking-[0.2em] text-taupe">Events</legend>
        <div className="mt-3 flex flex-wrap gap-4">
          {eventOptions.map((ev) => (
            <label key={ev} className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="events" value={ev} className="accent-bronze" />
              {ev}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <select name="services" defaultValue="" required className={inputCls}>
          <option value="" disabled>Services *</option>
          <option>Photography</option>
          <option>Films</option>
          <option>Both</option>
        </select>
        <select name="budget" defaultValue="" className={inputCls}>
          <option value="" disabled>Budget range</option>
          <option>Under ₹1L</option>
          <option>₹1L – ₹2.5L</option>
          <option>₹2.5L – ₹5L</option>
          <option>₹5L+</option>
        </select>
      </div>

      <input name="heardFrom" placeholder="How did you hear about us?" className={inputCls} />
      <textarea name="message" rows={4} placeholder="Tell us about your wedding" className={inputCls} />

      {status === "error" && <p className="text-sm text-bronze">{error}</p>}

      <Button type="submit" variant="primary" className="w-full sm:w-auto" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send inquiry"}
      </Button>
    </form>
  );
}
