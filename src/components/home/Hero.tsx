import { Button } from "@/components/Button";
import { whatsappLink } from "@/lib/data/site";

export function Hero() {
  return (
    <section className="relative flex h-[100svh] min-h-[640px] items-end overflow-hidden">
      {/* [PLACEHOLDER] full-bleed hero film/photo. Slow zoom + dark bottom gradient. */}
      <div className="vv-placeholder absolute inset-0 motion-safe:animate-[heroZoom_18s_ease-in-out_infinite_alternate]" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 md:px-10 md:pb-28">
        <p className="text-xs uppercase tracking-[0.35em] text-bronze">Bengaluru · India</p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.05] text-ivory md:text-7xl">
          Timeless wedding photography &amp; cinematic films.
        </h1>
        <p className="mt-6 max-w-xl text-base text-ivory/80">
          We document the unrepeatable — vows, glances, and the quiet in-between — into images and films you&apos;ll return to for a lifetime.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/contact">Check your date</Button>
          <Button href={whatsappLink()} variant="bronze-outline">WhatsApp us</Button>
        </div>
      </div>
      <style>{`@keyframes heroZoom{from{transform:scale(1)}to{transform:scale(1.12)}}`}</style>
    </section>
  );
}
