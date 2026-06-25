export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readMins: number;
  seed: string;
  keywords: string[];
};

export const posts: Post[] = [
  {
    slug: "bengaluru-wedding-photographer",
    title: "Choosing a Bengaluru Wedding Photographer: A Couple's Guide",
    excerpt: "How to find a wedding photographer in Bengaluru whose style, pace and presence match your day.",
    date: "2026-05-12",
    readMins: 6,
    seed: "post1",
    keywords: ["Bengaluru wedding photographer", "wedding photography Bengaluru"],
  },
  {
    slug: "wedding-film-cost-in-bengaluru",
    title: "What Does a Wedding Film Cost in Bengaluru?",
    excerpt: "A transparent look at what shapes wedding film pricing in Bengaluru — and how to budget for one you'll rewatch forever.",
    date: "2026-04-02",
    readMins: 7,
    seed: "post2",
    keywords: ["wedding film cost in Bengaluru", "wedding videography Bengaluru"],
  },
];

export const postBody: Record<string, string[]> = {
  "bengaluru-wedding-photographer": [
    "Your wedding photographer will spend more time with you on your wedding day than almost anyone else. Choosing the right one in a city as vibrant as Bengaluru is less about gear and more about fit.",
    "[PLACEHOLDER] Start with style. Editorial, documentary, traditional — decide what you're drawn to before you compare names.",
    "[PLACEHOLDER] Then look at full galleries, not just highlights. A consistent full wedding tells you more than ten perfect frames.",
    "Finally, meet them. The right Bengaluru wedding photographer should feel like a calm presence you forget is there.",
  ],
  "wedding-film-cost-in-bengaluru": [
    "Wedding film cost in Bengaluru varies widely, and for good reason — a film is a small production.",
    "[PLACEHOLDER] Crew size, number of days, drone work, and the length of the final film all move the price.",
    "[PLACEHOLDER] A highlight film differs from a feature film; most couples want both a short teaser and a longer story.",
    "Think of it as an heirloom. The cost is real, but so is rewatching your vows a decade from now.",
  ],
};
