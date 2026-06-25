export type Wedding = {
  slug: string;
  couple: string;
  city: string;
  // [PLACEHOLDER] swap `seed` for a real image path in /public once available.
  seed: string;
  quote: string;
};

export const weddings: Wedding[] = [
  { slug: "aarav-isha", couple: "Aarav & Isha", city: "Udaipur", seed: "wed1", quote: "They turned our chaos into poetry." },
  { slug: "rohan-meera", couple: "Rohan & Meera", city: "Bengaluru", seed: "wed2", quote: "Every frame feels like a memory we forgot we had." },
  { slug: "kabir-anika", couple: "Kabir & Anika", city: "Goa", seed: "wed3", quote: "The film made our families cry — happy tears." },
  { slug: "vivaan-tara", couple: "Vivaan & Tara", city: "Jaipur", seed: "wed4", quote: "Effortless presence, breathtaking results." },
];
