import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { FilmsGrid } from "./FilmsGrid";

export const metadata: Metadata = pageMeta({
  title: "Wedding Films",
  description: "Cinematic wedding films by Vajravows — showreel and individual wedding stories across India.",
  path: "/films",
});

export default function FilmsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Films"
        title="Wedding cinema, made to be rewatched"
        subtitle="A showreel and a growing library of individual wedding films. Press play."
      />
      <FilmsGrid />
    </>
  );
}
