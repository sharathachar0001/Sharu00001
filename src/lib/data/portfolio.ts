export type Gallery = {
  slug: string;
  title: string;
  type: "Wedding" | "Pre-wedding" | "Reception" | "Engagement";
  // [PLACEHOLDER] each `seed` becomes a real image path in /public.
  images: { seed: string; alt: string }[];
};

const grid = (prefix: string, n: number, alt: string) =>
  Array.from({ length: n }, (_, i) => ({ seed: `${prefix}${i + 1}`, alt: `${alt} — frame ${i + 1}` }));

export const galleries: Gallery[] = [
  { slug: "aarav-isha", title: "Aarav & Isha · Udaipur", type: "Wedding", images: grid("ai", 8, "Aarav & Isha wedding in Udaipur") },
  { slug: "rohan-meera", title: "Rohan & Meera · Bengaluru", type: "Wedding", images: grid("rm", 8, "Rohan & Meera wedding in Bengaluru") },
  { slug: "kabir-anika", title: "Kabir & Anika · Goa", type: "Pre-wedding", images: grid("ka", 6, "Kabir & Anika pre-wedding in Goa") },
  { slug: "vivaan-tara", title: "Vivaan & Tara · Jaipur", type: "Reception", images: grid("vt", 6, "Vivaan & Tara reception in Jaipur") },
];
