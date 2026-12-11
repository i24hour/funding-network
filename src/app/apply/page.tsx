import type { Metadata } from "next";
import { ApplyForm } from "@/components/apply-form";
import { Eyebrow } from "@/components/eyebrow";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Apply",
  description:
    "Apply to Funding Network. Every submission is personally reviewed, with a direct path to Nexus Venture Partners for standout companies.",
};

const notes = [
  {
    n: "01",
    title: "Send your application",
    body: `Review your answers and submit them here. Wait for your confirmation before closing the page.`,
  },
  {
    n: "02",
    title: "Direct review",
    body: "We personally read every single application. No automated rejections.",
  },
  {
    n: "03",
    title: "Clear response",
    body: "You will hear back with either an invitation to talk or a direct answer. No spam or mailing lists.",
  },
] as const;

export default function ApplyPage() {
  return (
    <div className="grid lg:grid-cols-[minmax(18rem,0.78fr)_minmax(0,1.22fr)]">
      <div className="bg-forest text-cream">
        <div className="px-6 pt-32 pb-16 md:px-10 lg:sticky lg:top-16 lg:px-12 lg:pt-28 lg:pb-16">
          <Eyebrow tone="forest">Applications</Eyebrow>
          <p className="display mt-6 text-[clamp(2.6rem,4vw,3.8rem)]">
            Tell us what you&apos;re building.
          </p>
          <p className="mt-6 max-w-sm text-base leading-7 text-cream/75">
            Keep it clear and direct. Share what exists today and how we can
            help.
          </p>
          <ol className="mt-12 space-y-8">
            {notes.map((note) => (
              <li key={note.n}>
                <p className="text-[0.72rem] tracking-[0.16em] text-gold uppercase">
                  {note.n}
                </p>
                <h2 className="mt-2 font-serif text-2xl tracking-[-0.03em]">
                  {note.title}
                </h2>
                <p className="mt-2 max-w-sm text-sm leading-6 text-cream/70">
                  {note.body}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col gap-3 text-sm">
            <a
              href={`mailto:${site.email}`}
              className="w-fit text-cream/85 underline decoration-gold/40 underline-offset-4 hover:text-gold hover:decoration-gold"
            >
              {site.email}
            </a>
            <WhatsAppLink className="w-fit text-cream/85 underline decoration-gold/40 underline-offset-4 hover:text-gold hover:decoration-gold" />
          </div>
          <p className="mt-8 text-[0.72rem] tracking-[0.16em] text-cream/70 uppercase">
            {site.domain}
          </p>
        </div>
      </div>
      <div className="bg-cream px-6 pt-28 pb-20 md:px-10 lg:px-14 lg:pt-28">
        <ApplyForm />
      </div>
    </div>
  );
}
