"use client";

import { useState } from "react";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Lightbox } from "@/components/Lightbox";
import { VideoEmbed } from "@/components/VideoEmbed";
import { films, type Film } from "@/lib/data/films";

export function FilmsGrid() {
  const [active, setActive] = useState<Film | null>(null);

  return (
    <Section>
      {/* Showreel */}
      <Reveal>
        <div className="vv-placeholder relative mb-16 flex aspect-video items-center justify-center">
          {/* [PLACEHOLDER] showreel embed/still. */}
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-ivory/60 text-ivory">▶</span>
        </div>
      </Reveal>

      <div className="grid gap-8 md:grid-cols-2">
        {films.map((f, i) => (
          <Reveal key={f.slug} delay={(i % 2) * 0.08}>
            <button onClick={() => setActive(f)} className="group block w-full text-left">
              <div className="vv-placeholder relative flex aspect-video items-center justify-center overflow-hidden">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ivory/70 text-ivory transition-transform group-hover:scale-110">▶</span>
              </div>
              <h2 className="mt-4 font-display text-2xl group-hover:text-bronze">{f.title}</h2>
              <p className="text-xs uppercase tracking-[0.2em] text-ink/60">{f.couple} · {f.city}</p>
            </button>
          </Reveal>
        ))}
      </div>

      <Lightbox open={!!active} onClose={() => setActive(null)}>
        {active && <VideoEmbed film={active} />}
      </Lightbox>
    </Section>
  );
}
