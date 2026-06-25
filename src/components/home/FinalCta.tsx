import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { whatsappLink } from "@/lib/data/site";

export function FinalCta() {
  return (
    <section className="vv-grain relative overflow-hidden">
      <div className="vv-placeholder absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0 bg-charcoal/65" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-3xl px-6 py-28 text-center text-ivory md:py-36">
        <Reveal>
          <h2 className="font-display text-4xl md:text-6xl">Your date might still be open. Let&apos;s find out.</h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/contact">Inquire</Button>
            <Button href={whatsappLink()} variant="bronze-outline">WhatsApp us</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
