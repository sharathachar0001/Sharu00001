export type Film = {
  slug: string;
  title: string;
  couple: string;
  city: string;
  provider: "youtube" | "vimeo";
  // [PLACEHOLDER] replace with real video IDs.
  videoId: string;
};

export const films: Film[] = [
  { slug: "aarav-isha", title: "A Palace by the Lake", couple: "Aarav & Isha", city: "Udaipur", provider: "youtube", videoId: "ScMzIvxBSi4" },
  { slug: "rohan-meera", title: "Hometown Vows", couple: "Rohan & Meera", city: "Bengaluru", provider: "youtube", videoId: "ScMzIvxBSi4" },
  { slug: "kabir-anika", title: "Where the Sea Begins", couple: "Kabir & Anika", city: "Goa", provider: "youtube", videoId: "ScMzIvxBSi4" },
  { slug: "vivaan-tara", title: "City of Gold", couple: "Vivaan & Tara", city: "Jaipur", provider: "youtube", videoId: "ScMzIvxBSi4" },
];
