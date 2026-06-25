import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Eyebrow } from "@/components/Eyebrow";
import { Placeholder } from "@/components/Placeholder";
import { founder, team } from "@/lib/data/team";

export const metadata: Metadata = pageMeta({
  title: "About",
  description: "The studio and the people behind Vajravows — our story, philosophy and team.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title="The people behind the lens" subtitle="A small studio with a documentary heart and a cinematic eye." />

      <Section>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <Placeholder label="Founder portrait" className="aspect-[4/5] w-full" />
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow>{founder.role}</Eyebrow>
            <h2 className="mt-4 font-display text-4xl">{founder.name}</h2>
            <p className="mt-6 text-ink/70">{founder.bio}</p>
          </Reveal>
        </div>
      </Section>

      <Section dark>
        <Reveal>
          <Eyebrow>The studio</Eyebrow>
          <p className="mt-6 max-w-3xl font-display text-3xl leading-snug">
            We believe the best wedding images are felt, not posed. Our role is to be present, prepared and quietly invisible — so your day stays yours.
          </p>
        </Reveal>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <Placeholder label={`${m.role} portrait`} rounded className="mx-auto aspect-square w-40" />
              <h3 className="mt-5 text-center font-display text-2xl">{m.name}</h3>
              <p className="text-center text-xs uppercase tracking-[0.2em] text-bronze">{m.role}</p>
              <p className="mt-3 text-center text-sm text-taupe">{m.bio}</p>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
