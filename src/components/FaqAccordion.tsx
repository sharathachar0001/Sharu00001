"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Faq } from "@/lib/data/faqs";

export function FaqAccordion({ items, tone = "dark" }: { items: Faq[]; tone?: "dark" | "light" }) {
  const [open, setOpen] = useState<number | null>(0);
  const line = tone === "dark" ? "border-white/15 divide-white/15" : "border-ink/15 divide-ink/15";
  const answer = tone === "dark" ? "text-taupe" : "text-ink/70";
  return (
    <div className={`divide-y border-y ${line}`}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span className="font-display text-xl">{it.q}</span>
              <span className="text-bronze" aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className={`pb-5 text-sm ${answer}`}>{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
