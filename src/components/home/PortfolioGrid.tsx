import Link from "next/link";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { Placeholder } from "@/components/Placeholder";

export function PortfolioGrid() {
  const tiles = Array.from({ length: 9 }, (_, i) => i);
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
      <div className="mt-10 columns-2 gap-3 md:columns-3 [&>*]:mb-3">
        {tiles.map((i) => (
          <Reveal key={i} delay={(i % 3) * 0.05}>
            <Link href="/portfolio" className="group block overflow-hidden" aria-label="View portfolio">
              {/* [PLACEHOLDER] real next/image once photos land in /public. */}
              <Placeholder
                label="Portfolio frame"
                className={`${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"} w-full transition-transform duration-700 group-hover:scale-105`}
              />
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="mt-8 md:hidden">
        <Link href="/portfolio" className="text-xs uppercase tracking-[0.2em] text-bronze">View all →</Link>
      </div>
    </Section>
  );
}
