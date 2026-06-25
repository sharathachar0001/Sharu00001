import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { Positioning } from "@/components/home/Positioning";
import { FilmsShowcase } from "@/components/home/FilmsShowcase";
import { PortfolioGrid } from "@/components/home/PortfolioGrid";
import { Services } from "@/components/home/Services";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { Process } from "@/components/home/Process";
import { InvestmentTeaser } from "@/components/home/InvestmentTeaser";
import { Testimonials } from "@/components/home/Testimonials";
import { FeaturedWeddings } from "@/components/home/FeaturedWeddings";
import { HomeFaq } from "@/components/home/HomeFaq";
import { FinalCta } from "@/components/home/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Positioning />
      <FilmsShowcase />
      <PortfolioGrid />
      <Services />
      <AboutTeaser />
      <Process />
      <InvestmentTeaser />
      <Testimonials />
      <FeaturedWeddings />
      <HomeFaq />
      <FinalCta />
    </>
  );
}
