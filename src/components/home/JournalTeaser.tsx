import Link from "next/link";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { Placeholder } from "@/components/Placeholder";
import { posts } from "@/lib/data/journal";

export function JournalTeaser() {
  return (
    <Section dark>
      <Reveal>
        <Eyebrow>Journal</Eyebrow>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">Notes for couples planning their day</h2>
      </Reveal>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {posts.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <Link href={`/journal/${p.slug}`} className="group block">
              <Placeholder label={p.title} className="aspect-[16/9] w-full" />
              <h3 className="mt-5 font-display text-2xl group-hover:text-bronze">{p.title}</h3>
              <p className="mt-2 text-sm text-taupe">{p.excerpt}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
