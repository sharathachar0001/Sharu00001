import type { MetadataRoute } from "next";
import { site } from "@/lib/data/site";
import { posts } from "@/lib/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/films", "/portfolio", "/about", "/investment", "/journal", "/contact"];
  const base = routes.map((r) => ({ url: `${site.url}${r}`, lastModified: new Date() }));
  const journal = posts.map((p) => ({ url: `${site.url}/journal/${p.slug}`, lastModified: new Date(p.date) }));
  return [...base, ...journal];
}
