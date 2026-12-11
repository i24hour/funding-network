import Link from "next/link";
import { Mark } from "@/components/mark";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { nav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="no-print bg-forest-deep text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_0.8fr] md:px-10">
        <div>
          <div className="flex items-center gap-3">
            <Mark className="size-6 text-gold" />
            <span className="text-[0.74rem] font-medium tracking-[0.18em] uppercase">
              {site.name}
            </span>
          </div>
          <p className="mt-6 max-w-md text-sm leading-6 text-cream/70">
            A founder community connecting ambitious entrepreneurs with venture
            capital, in partnership with {site.partner}.
          </p>
          <p className="mt-6 text-sm text-gold">Powered by {site.partner}</p>
        </div>
        <div className="flex flex-col gap-3 text-sm md:items-end">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-cream/80 underline decoration-gold/0 underline-offset-4 transition hover:text-gold hover:decoration-gold"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`mailto:${site.email}`}
            className="text-cream/80 underline decoration-gold/0 underline-offset-4 hover:text-gold hover:decoration-gold"
          >
            {site.email}
          </a>
          <WhatsAppLink className="text-cream/80 underline decoration-gold/0 underline-offset-4 hover:text-gold hover:decoration-gold" />
          <p className="tracking-[0.16em] text-cream/70 uppercase">{site.domain}</p>
        </div>
      </div>
      <div className="border-t border-gold/20">
        <p className="mx-auto max-w-6xl px-6 py-6 text-xs leading-5 text-cream/65 md:px-10">
          © 2026 {site.name}. Funding Network connects founders with venture
          capital in partnership with {site.partner}. Nothing on this site
          constitutes an offer to sell securities, a solicitation, or a
          guarantee of investment.
        </p>
      </div>
    </footer>
  );
}
