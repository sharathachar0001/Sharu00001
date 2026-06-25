import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { packages } from "@/lib/data/packages";
import { site, whatsappLink } from "@/lib/data/site";

export function InvestmentTeaser() {
  return (
    <Section>
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:items-center">
        <Reveal>
          <Eyebrow>Investment</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">Wedding collections from {site.priceFrom}</h2>
          <p className="mt-6 text-ink/70">Three considered packages, each fully tailorable to your days, events and venues.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/investment">See packages</Button>
            <Button href={whatsappLink()} variant="bronze-outline">Check your date on WhatsApp</Button>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid gap-4 sm:grid-cols-3">
            {packages.map((p) => (
              <div key={p.name} className={`border p-5 ${p.featured ? "border-bronze" : "border-ink/15"}`}>
                <div className="font-display text-2xl">{p.name}</div>
                <div className="mt-2 text-sm text-bronze">{p.priceFrom}</div>
                <p className="mt-3 text-xs text-ink/60">{p.tagline}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
