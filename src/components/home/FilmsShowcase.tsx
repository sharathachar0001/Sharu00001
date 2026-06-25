"use client";

import { useState } from "react";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { Lightbox } from "@/components/Lightbox";
import { VideoEmbed } from "@/components/VideoEmbed";
import { films, type Film } from "@/lib/data/films";

export function FilmsShowcase() {
  const [active, setActive] = useState<Film | null>(null);
  const [feature, ...rest] = films;

  return (
    <Section>
      <Reveal>
        <Eyebrow>Films</Eyebrow>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">Films you&apos;ll rewatch every anniversary</h2>
      </Reveal>

      <Reveal delay={0.1}>
        <button onClick={() => setActive(feature)} className="group mt-10 block w-full" aria-label={`Play ${feature.title}`}>
          <div className="vv-placeholder relative flex aspect-video items-center justify-center overflow-hidden">
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-ivory/70 text-ivory transition-transform group-hover:scale-110">▶</span>
          </div>
          <div className="mt-4 font-display text-2xl group-hover:text-bronze">{feature.title}</div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/60">{feature.couple} · {feature.city}</p>
        </button>
      </Reveal>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {rest.slice(0, 3).map((f, i) => (
          <Reveal key={f.slug} delay={i * 0.08}>
            <button onClick={() => setActive(f)} className="group block w-full text-left" aria-label={`Play ${f.title}`}>
              <div className="vv-placeholder relative flex aspect-video items-center justify-center overflow-hidden">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/70 text-ivory transition-transform group-hover:scale-110">▶</span>
              </div>
              <div className="mt-3 font-display text-lg group-hover:text-bronze">{f.title}</div>
            </button>
          </Reveal>
        ))}
      </div>

      <div className="mt-10"><Button href="/films" variant="bronze-outline">See all films</Button></div>

      <Lightbox open={!!active} onClose={() => setActive(null)}>
        {active && <VideoEmbed film={active} />}
      </Lightbox>
    </Section>
  );
}
