import type { Metadata } from "next";
import { site } from "@/lib/data/site";

export function pageMeta(opts: { title: string; description: string; path?: string }): Metadata {
  const url = `${site.url}${opts.path ?? ""}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: site.name,
      type: "website",
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/og.jpg`,
    email: site.contact.email,
    telephone: site.contact.phone,
    address: { "@type": "PostalAddress", addressLocality: site.base, addressCountry: "IN" },
    areaServed: "India",
    priceRange: site.priceFrom,
  };
}

export function serviceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Wedding photography and cinematic films",
    provider: { "@type": "LocalBusiness", name: site.name, url: site.url },
    areaServed: "India",
  };
}
