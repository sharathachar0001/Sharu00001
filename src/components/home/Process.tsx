import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";

const steps = [
  { n: "01", t: "Tell us your story", d: "Share your dates, venues and the events you're planning. We'll check availability and send a tailored quote." },
  { n: "02", t: "We build the coverage plan", d: "Together we map the rituals, timeline and light, so the right crew is in the right place all day." },
  { n: "03", t: "Be fully present", d: "On the day, we disappear into it — then return a film and gallery that feel exactly like it did." },
];

export function Process() {
  return (
    <Section dark>
      <Reveal>
        <Eyebrow>How it works</Eyebrow>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">From hello to heirloom</h2>
      </Reveal>
      <div className="mt-12 grid gap-10 md:grid-cols-3">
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
