export const site = {
  name: "Vajravows",
  tagline: "Cinematic wedding films & editorial photography",
  description:
    "Vajravows is a Bengaluru wedding studio crafting cinematic films and editorial photography across Karnataka, India and destination weddings.",
  url: "https://vajravows.com",
  base: "Bengaluru",
  serviceArea: "Karnataka + beyond",
  // [PLACEHOLDER] Replace bracketed values with real details.
  contact: {
    whatsappNumber: "[91XXXXXXXXXX]", // digits only, country code first
    email: "[hello@vajravows.com]",
    phone: "[+91XXXXXXXXXX]",
    instagram: "https://instagram.com/vajravows_weddingfilms",
  },
  stats: {
    weddings: "[150]",
    years: "[6]",
    cities: "[8]",
    films: "[120]",
  },
  priceFrom: "[₹___]",
  nav: [
    { href: "/films", label: "Films" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/about", label: "About" },
    { href: "/investment", label: "Investment" },
    { href: "/journal", label: "Journal" },
    { href: "/contact", label: "Contact" },
  ],
};

export const trustStats = [
  { value: `${site.stats.weddings}+`, label: "Weddings Filmed" },
  { value: `${site.stats.years}`, label: "Years" },
  { value: `${site.stats.cities}`, label: "Cities" },
  { value: `${site.stats.films}+`, label: "Films Delivered" },
];

export const whatsappLink = (
  text = "Hi Vajravows, I'd like to check availability for my wedding date.",
) => `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const instagramLink = () => site.contact.instagram;
