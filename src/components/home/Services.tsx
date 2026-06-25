import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/data/services";

export function Services() {
  return (
    <Section dark>
      <Reveal>
        <Eyebrow>What we do</Eyebrow>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">Coverage, end to end</h2>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <div className="flex h-full flex-col border border-white/15 p-7">
              <h3 className="font-display text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm text-taupe">{s.blurb}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
