import { Button } from "@/components/Button";

export function Hero() {
  return (
    <section className="vv-grain relative flex h-[100svh] min-h-[640px] items-end overflow-hidden">
      {/* [PLACEHOLDER] full-bleed hero film (muted loop + poster) or still. Slow Ken-Burns zoom. */}
      <div className="vv-placeholder absolute inset-0 motion-safe:animate-[heroZoom_18s_ease-in-out_infinite_alternate]" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 md:px-10 md:pb-28">
        <p className="text-xs uppercase tracking-[0.35em] text-bronze">
          Cinematic Wedding Films &amp; Photography · Karnataka + Beyond
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.05] tracking-tight text-ivory md:text-7xl">
          Your wedding, the way it actually felt.
        </h1>
        <p className="mt-6 max-w-xl text-base text-ivory/80">
          We plan our coverage around your rituals and your light, disappear into the day, and return a film and photographs that feel like it really was.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/contact">Inquire / Check your date</Button>
          <Button href="/films" variant="bronze-outline">Watch our films</Button>
        </div>
      </div>
      <style>{`@keyframes heroZoom{from{transform:scale(1)}to{transform:scale(1.12)}}`}</style>
    </section>
  );
}
