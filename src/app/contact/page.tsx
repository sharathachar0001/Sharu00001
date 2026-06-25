import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { site, whatsappLink, instagramLink } from "@/lib/data/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: "Check your wedding date with Vajravows. Inquire via the form, WhatsApp, email or Instagram.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's check your date" subtitle="Tell us about your wedding and we'll be in touch within a day or two." />
      <Section>
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr]">
          <ContactForm />
          <aside className="space-y-8">
            <div>
              <h2 className="font-display text-2xl">Prefer to message?</h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-bronze hover:underline">WhatsApp →</a></li>
                <li><a href={`mailto:${site.contact.email}`} className="text-bronze hover:underline">{site.contact.email}</a></li>
                <li><a href={`tel:${site.contact.phone}`} className="text-bronze hover:underline">{site.contact.phone}</a></li>
                <li><a href={instagramLink()} target="_blank" rel="noopener noreferrer" className="text-bronze hover:underline">Instagram →</a></li>
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl">Based in</h2>
              <p className="mt-3 text-sm text-ink/70">{site.base}, India — available for travel and destination weddings worldwide.</p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
