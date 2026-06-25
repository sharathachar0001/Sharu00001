import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { StatsBand } from "@/components/home/StatsBand";
import { FeaturedWeddings } from "@/components/home/FeaturedWeddings";
import { FilmsTeaser } from "@/components/home/FilmsTeaser";
import { Positioning } from "@/components/home/Positioning";
import { PortfolioTeaser } from "@/components/home/PortfolioTeaser";
import { Process } from "@/components/home/Process";
import { Testimonials } from "@/components/home/Testimonials";
import { PackagesTeaser } from "@/components/home/PackagesTeaser";
import { Coverage } from "@/components/home/Coverage";
import { JournalTeaser } from "@/components/home/JournalTeaser";
import { FinalCta } from "@/components/home/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <StatsBand />
      <FeaturedWeddings />
      <FilmsTeaser />
      <Positioning />
      <PortfolioTeaser />
      <Process />
      <Testimonials />
      <PackagesTeaser />
      <Coverage />
      <JournalTeaser />
      <FinalCta />
    </>
  );
}
