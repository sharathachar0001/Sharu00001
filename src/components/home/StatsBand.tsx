import { Stat } from "@/components/Stat";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/data/site";

export function StatsBand() {
  return (
    <section className="bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 py-16 md:grid-cols-4 md:px-10">
        {site.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <Stat value={s.value} label={s.label} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
