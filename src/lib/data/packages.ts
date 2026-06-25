export type Pkg = {
  name: string;
  tagline: string;
  priceFrom: string;
  featured?: boolean;
  includes: string[];
};

export const packages: Pkg[] = [
  {
    name: "Essentials",
    tagline: "Single-day, photography-led coverage.",
    priceFrom: "₹[PLACEHOLDER]",
    includes: [
      "1 photographer, up to 8 hours",
      "300+ edited high-resolution images",
      "Online gallery with download",
      "Single-day event (wedding or reception)",
    ],
  },
  {
    name: "Signature",
    tagline: "Our most-loved photo + film coverage.",
    priceFrom: "₹[PLACEHOLDER]",
    featured: true,
    includes: [
      "2 photographers + 1 cinematographer",
      "Full wedding + reception coverage",
      "500+ edited images + 3–5 min highlight film",
      "Pre-wedding consultation & shot planning",
      "Online gallery + premium delivery box",
    ],
  },
  {
    name: "Cinematic",
    tagline: "Multi-day, full creative production.",
    priceFrom: "₹[PLACEHOLDER]",
    includes: [
      "Dedicated photo + film crew",
      "Multi-day / multi-city coverage",
      "Feature film + highlight + teaser",
      "Drone & second-angle coverage",
      "Album design + heirloom prints",
    ],
  },
];

export const pricingFaq = [
  { q: "What does pricing depend on?", a: "Coverage days, number of events, crew size, travel, and deliverables (photo only vs. photo + film). Every wedding is quoted to fit." },
  { q: "Do you travel outside Bengaluru?", a: "Yes — we shoot across India and abroad. Travel and stay are added at actuals for destinations outside our base city." },
  { q: "How much is the booking advance?", a: "[PLACEHOLDER] Typically a percentage of the package to reserve your date, with the balance due before delivery." },
  { q: "When do we receive our photos and film?", a: "[PLACEHOLDER] A sneak-peek within days, the full gallery in a few weeks, and films within the agreed timeline." },
];
