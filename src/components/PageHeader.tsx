import { Eyebrow } from "@/components/Eyebrow";

export function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <section className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-36 md:px-10 md:pb-24 md:pt-44">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-3xl font-display text-5xl md:text-6xl">{title}</h1>
        {subtitle ? <p className="mt-5 max-w-2xl text-taupe">{subtitle}</p> : null}
      </div>
    </section>
  );
}
