import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { testimonials } from "@/lib/data/testimonials";

function Stars() {
  return (
    <div className="flex gap-1 text-bronze" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden="true">★</span>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <Section>
      <Reveal>
        <Eyebrow>Kind words</Eyebrow>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">From the couples we&apos;ve served</h2>
      </Reveal>
      {/* Mobile: horizontal snap slider. Desktop: 3-up grid. */}
      <div className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
        {testimonials.map((t, i) => (
          <Reveal key={t.couple} delay={i * 0.08} className="min-w-[85%] snap-center md:min-w-0">
            <figure className="flex h-full flex-col justify-between border border-ink/15 p-8">
              <div>
                <Stars />
                <blockquote className="mt-4 font-display text-xl leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
              </div>
              <figcaption className="mt-6 text-xs uppercase tracking-[0.2em] text-bronze">
                {t.couple} · {t.city}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
