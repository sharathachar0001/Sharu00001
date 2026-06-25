import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";

export function FilmsTeaser() {
  return (
    <Section dark>
      <div className="grid items-center gap-12 md:grid-cols-2">
        <Reveal>
          <Eyebrow>Signature films</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">Films you&apos;ll rewatch on every anniversary</h2>
          <p className="mt-6 text-taupe">
            Scored, paced and edited like short cinema — your day, distilled into a few unforgettable minutes.
          </p>
          <div className="mt-8"><Button href="/films" variant="bronze-outline">Watch the films</Button></div>
        </Reveal>
        <Reveal delay={0.1}>
          {/* [PLACEHOLDER] showreel still / hover-play teaser. */}
          <div className="vv-placeholder relative flex aspect-video items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-ivory/60 text-ivory">▶</span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
