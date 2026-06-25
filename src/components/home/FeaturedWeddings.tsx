import Link from "next/link";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { weddings } from "@/lib/data/weddings";

export function FeaturedWeddings() {
  return (
    <section className="bg-ivory">
      <div className="mx-auto max-w-6xl px-6 pt-20 md:px-10 md:pt-28">
        <Reveal>
          <Eyebrow>Featured weddings</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">Stories we&apos;ve been trusted with</h2>
        </Reveal>
      </div>
      <div className="mt-14">
        {weddings.map((w) => (
          <Link key={w.slug} href="/films" className="group relative block h-[70vh] min-h-[420px] w-full overflow-hidden">
            {/* [PLACEHOLDER] Solène-style full-bleed band for {w.couple}. */}
            <div className="vv-placeholder absolute inset-0 transition-transform duration-[1200ms] group-hover:scale-105" aria-hidden="true" />
            <div className="absolute inset-0 bg-charcoal/45 transition-opacity group-hover:bg-charcoal/35" aria-hidden="true" />
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-ivory">
              <h3 className="font-display text-4xl uppercase tracking-[0.15em] md:text-6xl">{w.couple}</h3>
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-taupe">{w.venue} · {w.city} · {w.date}</p>
              <span className="mt-6 text-xs uppercase tracking-[0.2em] text-bronze opacity-0 transition-opacity group-hover:opacity-100">
                Watch the film →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
