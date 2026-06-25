export const site = {
  name: "Vajravows",
  tagline: "Wedding photography & cinematic films",
  description:
    "Vajravows is a Bengaluru-based wedding photography and cinematic film studio crafting timeless, editorial wedding stories across India.",
  url: "https://vajravows.com",
  base: "Bengaluru",
  // [PLACEHOLDER] Replace contact details with real values.
  contact: {
    whatsapp: "[PLACEHOLDER_WHATSAPP]", // digits only, e.g. 9198XXXXXXXX
    email: "[PLACEHOLDER_EMAIL]",
    phone: "[PLACEHOLDER_PHONE]",
    instagram: "[PLACEHOLDER_INSTAGRAM_HANDLE]",
  },
  priceFrom: "₹[PLACEHOLDER_PRICE]",
  stats: [
    { value: "[PLACEHOLDER]+", label: "Weddings" },
    { value: "[PLACEHOLDER]+", label: "Years" },
    { value: "[PLACEHOLDER]+", label: "Cities" },
    { value: "[PLACEHOLDER]+", label: "Films" },
  ],
  nav: [
    { href: "/films", label: "Films" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/about", label: "About" },
    { href: "/investment", label: "Investment" },
    { href: "/journal", label: "Journal" },
    { href: "/contact", label: "Contact" },
  ],
};

export const whatsappLink = (text = "Hi Vajravows, I'd love to know more about your wedding coverage.") =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;

export const instagramLink = () =>
  `https://instagram.com/${site.contact.instagram.replace("@", "")}`;
