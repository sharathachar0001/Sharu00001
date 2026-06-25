import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";

const steps = [
  { n: "01", t: "Say hello", d: "Tell us your dates, venues and vision. We'll check availability and send a tailored quote." },
  { n: "02", t: "Plan together", d: "A pre-wedding consultation to map moments, timelines and the look you love." },
  { n: "03", t: "We shoot", d: "Calm, present and prepared — we capture your day as it truly unfolds." },
  { n: "04", t: "Relive it", d: "A sneak peek within days, then your full gallery and films, beautifully delivered." },
];

export function Process() {
  return (
    <Section dark>
      <Reveal>
        <Eyebrow>How we work</Eyebrow>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">From hello to heirloom</h2>
      </Reveal>
      <div className="mt-12 grid gap-10 md:grid-cols-4">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.08}>
            <div className="font-display text-3xl text-bronze">{s.n}</div>
            <h3 className="mt-3 font-display text-2xl">{s.t}</h3>
            <p className="mt-3 text-sm text-taupe">{s.d}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
