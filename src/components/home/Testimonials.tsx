import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { testimonials } from "@/lib/data/testimonials";

export function Testimonials() {
  return (
    <Section>
      <Reveal>
        <Eyebrow>Kind words</Eyebrow>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">From the couples we&apos;ve served</h2>
      </Reveal>
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.couple} delay={i * 0.08}>
            <figure className="flex h-full flex-col justify-between border border-taupe/30 p-8">
              <blockquote className="font-display text-xl leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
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
