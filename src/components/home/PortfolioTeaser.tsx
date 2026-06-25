import Link from "next/link";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { Placeholder } from "@/components/Placeholder";

export function PortfolioTeaser() {
  const tiles = Array.from({ length: 6 }, (_, i) => i);
  return (
    <Section>
      <Reveal>
        <div className="flex items-end justify-between">
          <div>
            <Eyebrow>Portfolio</Eyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">A few favourite frames</h2>
          </div>
          <Link href="/portfolio" className="hidden text-xs uppercase tracking-[0.2em] text-bronze hover:underline md:block">
            View all
          </Link>
        </div>
      </Reveal>
      <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
        {tiles.map((i) => (
          <Reveal key={i} delay={(i % 3) * 0.06}>
            {/* [PLACEHOLDER] real next/image once photos are in /public. */}
            <Placeholder label="Portfolio frame" className={`${i % 2 ? "aspect-[3/4]" : "aspect-square"} w-full`} />
          </Reveal>
        ))}
      </div>
      <div className="mt-8 md:hidden">
        <Link href="/portfolio" className="text-xs uppercase tracking-[0.2em] text-bronze">View all →</Link>
      </div>
    </Section>
  );
}
