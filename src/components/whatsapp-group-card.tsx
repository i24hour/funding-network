import { Mark } from "@/components/mark";
import { site } from "@/lib/site";

export function WhatsAppGroupCard() {
  return (
    <aside className="border border-forest/15 bg-ivory">
      <div className="flex items-center justify-between gap-4 bg-forest px-6 py-4 text-cream">
        <div className="flex items-center gap-2.5">
          <Mark className="size-4 text-gold" />
          <span className="text-[0.68rem] font-medium tracking-[0.18em] uppercase">
            Founder group
          </span>
        </div>
        <span className="text-[0.66rem] font-medium tracking-[0.16em] text-gold uppercase">
          WhatsApp
        </span>
      </div>

      <div className="p-6">
        <div className="mx-auto w-full max-w-[14.5rem] border border-forest/15 bg-ivory p-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/whatsapp-group-qr.svg"
            alt="QR code to join the Funding Network WhatsApp group"
            width={232}
            height={232}
            className="block aspect-square w-full"
          />
        </div>

        <p className="mt-5 font-serif text-xl tracking-[-0.02em] text-forest">
          Join the community
        </p>
        <p className="mt-1.5 text-sm leading-6 text-forest/70">
          Scan with WhatsApp to connect with founders in the network.
        </p>

        <a
          href={site.whatsappGroup}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-[0.74rem] font-medium tracking-[0.16em] text-forest uppercase underline decoration-gold underline-offset-[6px] transition-colors hover:text-bronze"
        >
          <span>Open invite link</span>
          <span aria-hidden="true" className="text-gold">
            →
          </span>
        </a>
      </div>
    </aside>
  );
}
