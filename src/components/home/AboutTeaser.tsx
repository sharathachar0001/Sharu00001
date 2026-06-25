import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { Placeholder } from "@/components/Placeholder";

export function AboutTeaser() {
  return (
    <Section>
      <div className="grid items-center gap-12 md:grid-cols-2">
        <Reveal>
          {/* [PLACEHOLDER] founder / team photo. */}
          <Placeholder label="Founder & team portrait" className="aspect-[4/5] w-full" />
        </Reveal>
        <Reveal delay={0.1}>
          <Eyebrow>The studio</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">A small team, fully invested in your day</h2>
          <p className="mt-6 text-ink/70">
            Vajravows began with a simple belief: a wedding should be felt, not performed. We plan quietly, shoot calmly, and stay out of your way so the day stays yours.
          </p>
          <p className="mt-4 text-ink/70">
            Film and photography work as one team, sharing the same eye for light and ritual — so your story comes back whole, from every angle.
          </p>
          <div className="mt-8"><Button href="/about" variant="bronze-outline">Meet the studio</Button></div>
        </Reveal>
      </div>
    </Section>
  );
}
