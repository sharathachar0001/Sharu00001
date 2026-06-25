import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";

export function Intro() {
  return (
    <Section>
      <Reveal>
        <Eyebrow>The studio</Eyebrow>
        <p className="mt-6 max-w-3xl font-display text-3xl leading-snug md:text-4xl">
          Vajravows is a small studio with a single obsession: making the most important day of your life feel exactly as it did — only forever.
        </p>
        <p className="mt-6 max-w-2xl text-taupe">
          Editorial, unhurried and deeply personal. We blend documentary instinct with cinematic craft, so nothing real is staged and nothing beautiful is missed.
        </p>
      </Reveal>
    </Section>
  );
}
