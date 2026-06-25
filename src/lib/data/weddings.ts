export type Wedding = {
  slug: string;
  couple: string;
  venue: string;
  city: string;
  date: string;
  // [PLACEHOLDER] swap `seed` for a real image path in /public once available.
  seed: string;
  quote: string;
};

export const weddings: Wedding[] = [
  { slug: "priya-arjun", couple: "Priya & Arjun", venue: "The Leela Palace", city: "Udaipur", date: "Nov 2025", seed: "wed1", quote: "They turned our chaos into poetry." },
  { slug: "rohan-meera", couple: "Rohan & Meera", venue: "Taj West End", city: "Bengaluru", date: "Feb 2025", seed: "wed2", quote: "Every frame feels like a memory we forgot we had." },
  { slug: "kabir-anika", couple: "Kabir & Anika", venue: "W Goa", city: "Goa", date: "Jan 2025", seed: "wed3", quote: "The film made our families cry — happy tears." },
  { slug: "vivaan-tara", couple: "Vivaan & Tara", venue: "Rambagh Palace", city: "Jaipur", date: "Dec 2024", seed: "wed4", quote: "Effortless presence, breathtaking results." },
];
