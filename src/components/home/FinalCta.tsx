import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { whatsappLink } from "@/lib/data/site";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden">
      <div className="vv-placeholder absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0 bg-ink/60" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-3xl px-6 py-28 text-center text-ivory md:py-36">
        <Reveal>
          <h2 className="font-display text-4xl md:text-6xl">Let&apos;s tell your story</h2>
          <p className="mx-auto mt-5 max-w-xl text-ivory/80">
            Dates book quickly, especially in season. Reach out and we&apos;ll hold your day while we talk.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/contact">Inquire now</Button>
            <Button href={whatsappLink()} variant="bronze-outline">WhatsApp us</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
