"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/data/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-colors duration-500 ${
        solid ? "bg-charcoal/95 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-10">
        <Link href="/" className="font-display text-2xl tracking-wide text-ivory" onClick={() => setOpen(false)}>
          {site.name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {site.nav
            .filter((n) => n.href !== "/contact")
            .map((n) => (
              <Link key={n.href} href={n.href} className="text-xs uppercase tracking-[0.2em] text-ivory/80 hover:text-bronze transition-colors">
                {n.label}
              </Link>
            ))}
          <Link
            href="/contact"
            className="border border-bronze px-5 py-2 text-xs uppercase tracking-[0.2em] text-bronze transition-colors hover:bg-bronze hover:text-ivory"
          >
            Inquire
          </Link>
        </nav>

        <button
          className="md:hidden text-ivory"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <div className="space-y-1.5">
            <span className={`block h-px w-7 bg-ivory transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-px w-7 bg-ivory transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-px w-7 bg-ivory transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="fixed inset-0 -z-10 flex flex-col items-center justify-center gap-8 bg-charcoal md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {site.nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl text-ivory hover:text-bronze"
              >
                {n.label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
