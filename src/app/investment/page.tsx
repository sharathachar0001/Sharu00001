import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { whatsappLink, site } from "@/lib/data/site";
import { packages, pricingFaq } from "@/lib/data/packages";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = pageMeta({
  title: "Investment",
  description: "Wedding photography and film packages by Vajravows — Essentials, Signature and Cinematic. Photography from " + site.priceFrom + ".",
  path: "/investment",
});

export default function InvestmentPage() {
  return (
    <>
      <PageHeader eyebrow="Investment" title="Considered packages, tailored to you" subtitle={`Photography from ${site.priceFrom}. Every wedding is unique — these are starting points we shape around your days.`} />

      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div className={`flex h-full flex-col border p-8 ${p.featured ? "border-bronze bg-charcoal text-ivory" : "border-ink/15"}`}>
                {p.featured && <span className="mb-3 text-xs uppercase tracking-[0.25em] text-bronze">Most loved</span>}
                <h2 className="font-display text-3xl">{p.name}</h2>
                <p className={`mt-2 text-sm ${p.featured ? "text-taupe" : "text-ink/70"}`}>{p.tagline}</p>
                <div className="mt-5 text-bronze">From {p.priceFrom}</div>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {p.includes.map((inc) => (
                    <li key={inc} className="flex gap-3">
                      <span className="text-bronze" aria-hidden="true">✦</span>
                      <span className={p.featured ? "text-ivory/90" : "text-ink/80"}>{inc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8"><Button href="/contact" variant={p.featured ? "primary" : "bronze-outline"} className="w-full">Inquire</Button></div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section dark>
        <Reveal>
          <h2 className="font-display text-4xl md:text-5xl">Pricing questions</h2>
        </Reveal>
        <div className="mt-10"><FaqAccordion items={pricingFaq} /></div>
        <div className="mt-12 flex flex-wrap gap-4">
          <Button href="/contact">Inquire now</Button>
          <Button href={whatsappLink()} variant="bronze-outline">WhatsApp us</Button>
        </div>
      </Section>
    </>
  );
}
