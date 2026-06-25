import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";

const cities = ["Bengaluru", "Udaipur", "Jaipur", "Goa", "Mumbai", "Hyderabad", "Coorg", "Delhi", "Destination · Worldwide"];

export function Coverage() {
  return (
    <Section>
      <Reveal>
        <Eyebrow>Where we shoot</Eyebrow>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">Based in Bengaluru, available everywhere</h2>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
          {cities.map((c) => (
            <span key={c} className="font-display text-2xl text-ink/70 md:text-3xl">{c}</span>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
