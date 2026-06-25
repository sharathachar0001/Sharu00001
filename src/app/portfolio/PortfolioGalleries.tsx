"use client";

import { useState } from "react";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Placeholder } from "@/components/Placeholder";
import { Lightbox } from "@/components/Lightbox";
import { galleries } from "@/lib/data/portfolio";

export function PortfolioGalleries() {
  const [active, setActive] = useState<{ alt: string } | null>(null);

  return (
    <>
      {galleries.map((g) => (
        <Section key={g.slug}>
          <Reveal>
            <div className="flex items-end justify-between">
              <h2 className="font-display text-3xl md:text-4xl">{g.title}</h2>
              <span className="text-xs uppercase tracking-[0.2em] text-bronze">{g.type}</span>
            </div>
          </Reveal>
          <div className="mt-8 columns-2 gap-3 md:columns-3 [&>*]:mb-3">
            {g.images.map((img, i) => (
              <Reveal key={img.seed} delay={(i % 3) * 0.05}>
                <button onClick={() => setActive(img)} className="group block w-full overflow-hidden" aria-label={img.alt}>
                  {/* [PLACEHOLDER] swap for next/image with the real file. */}
                  <Placeholder
                    label={img.alt}
                    className={`${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"} w-full transition-transform duration-700 group-hover:scale-105`}
                  />
                </button>
              </Reveal>
            ))}
          </div>
        </Section>
      ))}

      <Lightbox open={!!active} onClose={() => setActive(null)}>
        {active && <Placeholder label={active.alt} className="aspect-[3/2] w-full" />}
      </Lightbox>
    </>
  );
}
