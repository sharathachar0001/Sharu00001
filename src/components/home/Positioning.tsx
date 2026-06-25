import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";

const points = [
  "We plan coverage around your rituals and the light — not a generic shot list.",
  "One unified film and photography team, so nothing is missed from either angle.",
  "No constant posing — we direct only when it helps, then let the day breathe.",
  "A film that feels like the day actually felt, not a music video of strangers.",
  "On-time delivery, with every date agreed in writing before we begin.",
];

export function Positioning() {
  return (
    <Section dark>
      <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <Eyebrow>Why Vajravows</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">
            Most studios show up on the day. We plan it, then disappear into it.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="space-y-5">
            {points.map((p) => (
              <li key={p} className="flex gap-4">
                <span aria-hidden="true" className="mt-1 text-bronze">✦</span>
                <span className="text-lg text-ivory/90">{p}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
