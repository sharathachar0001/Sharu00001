import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Placeholder } from "@/components/Placeholder";
import { Button } from "@/components/Button";
import { posts, postBody } from "@/lib/data/journal";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    ...pageMeta({ title: post.title, description: post.excerpt, path: `/journal/${post.slug}` }),
    keywords: post.keywords,
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const body = postBody[post.slug] ?? [];

  return (
    <>
      <section className="bg-charcoal text-ivory">
        <div className="mx-auto max-w-3xl px-6 pb-12 pt-36 md:pt-44">
          <Eyebrow>Journal</Eyebrow>
          <h1 className="mt-5 font-display text-4xl md:text-5xl">{post.title}</h1>
          <div className="mt-4 text-xs uppercase tracking-[0.2em] text-taupe">
            {new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · {post.readMins} min read
          </div>
        </div>
      </section>

      <Section>
        <article className="mx-auto max-w-3xl">
          <Placeholder label={post.title} className="aspect-[16/9] w-full" />
          {/* MDX-ready: replace this mapped body with an MDX import per post when ready. */}
          <div className="prose mt-10 space-y-6">
            {body.map((para, i) => (
              <p key={i} className="text-lg leading-relaxed text-ink/85">{para}</p>
            ))}
          </div>
          <div className="mt-12 border-t border-taupe/30 pt-8">
            <p className="font-display text-2xl">Planning your wedding?</p>
            <p className="mt-2 text-ink/70">We&apos;d love to hear about your day.</p>
            <div className="mt-6"><Button href="/contact">Check your date</Button></div>
          </div>
        </article>
      </Section>
    </>
  );
}
