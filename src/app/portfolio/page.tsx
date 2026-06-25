import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { PortfolioGalleries } from "./PortfolioGalleries";

export const metadata: Metadata = pageMeta({
  title: "Portfolio",
  description: "Wedding photography portfolio by Vajravows — galleries grouped by wedding and event type.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHeader eyebrow="Portfolio" title="Galleries" subtitle="Full stories, not just highlights — grouped by wedding and event." />
      <PortfolioGalleries />
    </>
  );
}
