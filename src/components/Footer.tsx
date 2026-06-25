import Link from "next/link";
import { site, whatsappLink, instagramLink } from "@/lib/data/site";

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-4 md:px-10">
        <div className="md:col-span-1">
          <div className="font-display text-3xl">{site.name}</div>
          <p className="mt-4 max-w-xs text-sm text-taupe">
            {site.tagline}. Based in {site.base}, available across {site.serviceArea}.
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-bronze">Navigate</div>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-bronze">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-bronze">Connect</div>
          <ul className="mt-4 space-y-2 text-sm text-ivory/80">
            <li><a href={instagramLink()} target="_blank" rel="noopener noreferrer" className="hover:text-bronze">Instagram</a></li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-bronze">WhatsApp</a></li>
            <li><a href={`mailto:${site.contact.email}`} className="hover:text-bronze">{site.contact.email}</a></li>
            <li><a href={`tel:${site.contact.phone}`} className="hover:text-bronze">{site.contact.phone}</a></li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-bronze">Newsletter</div>
          <p className="mt-4 text-sm text-taupe">Occasional notes — new films, planning tips. No spam.</p>
          {/* [PLACEHOLDER] wire to your email provider / n8n. */}
          <form className="mt-4 flex gap-2" action="#">
            <input
              type="email"
              required
              aria-label="Email address"
              placeholder="Your email"
              className="w-full border border-white/20 bg-transparent px-3 py-2 text-sm outline-none focus:border-bronze"
            />
            <button type="submit" className="border border-bronze px-4 text-xs uppercase tracking-[0.15em] text-bronze hover:bg-bronze hover:text-ivory">
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-taupe md:flex-row md:items-center md:justify-between md:px-10">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>{site.base} · India</span>
        </div>
      </div>
    </footer>
  );
}
