import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Placeholder } from "@/components/Placeholder";
import { posts } from "@/lib/data/journal";

export const metadata: Metadata = pageMeta({
  title: "Journal",
  description: "Wedding planning notes and stories from Vajravows — guides for couples in Bengaluru and beyond.",
  path: "/journal",
});

export default function JournalPage() {
  return (
    <>
      <PageHeader eyebrow="Journal" title="Stories & guides" subtitle="Honest, useful notes for couples planning their wedding." />
      <Section>
        <div className="grid gap-12 md:grid-cols-2">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08}>
              <Link href={`/journal/${p.slug}`} className="group block">
                <Placeholder label={p.title} className="aspect-[16/9] w-full" />
                <div className="mt-4 text-xs uppercase tracking-[0.2em] text-bronze">
                  {new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · {p.readMins} min read
                </div>
                <h2 className="mt-2 font-display text-3xl group-hover:text-bronze">{p.title}</h2>
                <p className="mt-2 text-ink/70">{p.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
