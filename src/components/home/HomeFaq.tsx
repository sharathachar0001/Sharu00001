import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { FaqAccordion } from "@/components/FaqAccordion";
import { faqs } from "@/lib/data/faqs";

export function HomeFaq() {
  return (
    <Section>
      <Reveal>
        <Eyebrow>Good to know</Eyebrow>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">Frequently asked</h2>
      </Reveal>
      <div className="mt-10"><FaqAccordion items={faqs} tone="light" /></div>
    </Section>
  );
}
