import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";

const points = [
  "A calm, unobtrusive presence — we document, we never direct your day away from you.",
  "Editorial colour and timeless tones that won't look dated in twenty years.",
  "Photo and film crews who work as one, so nothing is missed from either angle.",
  "Honest pricing and clear deliverables — no surprises after you book.",
  "Full galleries delivered, not just a curated few — your whole story is yours.",
];

export function Positioning() {
  return (
    <Section>
      <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <Eyebrow>Why couples choose us</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">A different kind of wedding studio</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="space-y-5">
            {points.map((p) => (
              <li key={p} className="flex gap-4">
                <span aria-hidden="true" className="mt-1 text-bronze">✦</span>
                <span className="text-lg text-ink/90">{p}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
