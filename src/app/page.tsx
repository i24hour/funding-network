import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { Eyebrow } from "@/components/eyebrow";
import { Mark } from "@/components/mark";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { site } from "@/lib/site";

const doors = [
  { n: "01", href: "/thesis", title: "The thesis", hint: "Who we fund" },
  { n: "02", href: "/#path", title: "The path", hint: "How a read works" },
  { n: "03", href: "/#partnership", title: "Partnership", hint: "Nexus Venture Partners" },
] as const;

const standards = [
  {
    n: "01",
    title: "Visible work",
    body: "A product, a customer, a prototype, or revenue. Something that exists outside a deck.",
  },
  {
    n: "02",
    title: "A founder who stays",
    body: "Early is welcome. We back people who will still be in the company when the story gets quiet.",
  },
  {
    n: "03",
    title: "Scale",
    body: "Funding Network is built for outcomes that matter. The kind that can change a founder's life, and return capital with room to spare.",
  },
] as const;

const nodes = [
  {
    title: "Founder",
    body: "The person doing the work.",
  },
  {
    title: "Funding Network",
    body: "The read, and the door.",
  },
  {
    title: site.partner,
    body: "The venture firm beside us.",
  },
] as const;

const steps = [
  {
    n: "01",
    title: "Write",
    body: "Tell us what you are building, what already exists, and what you need. Plain language is an advantage.",
  },
  {
    n: "02",
    title: "A real read",
    body: "Every application is read by the partnership. The reply is a conversation, or a clear no.",
  },
  {
    n: "03",
    title: "Sit down",
    body: "A working conversation. You keep the company. There is no panel and no demo-day clock.",
  },
  {
    n: "04",
    title: "Introduce",
    body: "A fit moves toward capital, and toward Nexus Venture Partners when the company belongs in that practice.",
  },
] as const;

const sectors = [
  { name: "Applied intelligence", note: "Software that does a job" },
  { name: "Financial infrastructure", note: "How money moves" },
  { name: "Climate and energy", note: "The physical economy" },
  { name: "Health", note: "Care, and the systems around it" },
  { name: "Commerce", note: "Buying as a habit" },
  { name: "Builder tools", note: "For people who ship" },
  { name: "Industrial software", note: "How operations run" },
  { name: "Consumer", note: "Products used every day" },
] as const;

const wrap = "mx-auto w-full max-w-6xl px-6 md:px-10";

export default function Home() {
  return (
    <>
      <section className="grid min-h-svh border-b border-gold/40 lg:grid-cols-[minmax(0,1.2fr)_minmax(26rem,0.9fr)]">
        <div className="flex flex-col justify-between bg-forest px-6 pt-28 pb-14 text-cream md:px-10 lg:px-14 lg:pt-32 lg:pb-16">
          <div className="flex items-center gap-3">
            <Mark className="size-7 text-gold" />
            <p className="text-[0.72rem] font-medium tracking-[0.22em] text-gold uppercase">
              Founder community
            </p>
          </div>
          <div className="my-14 lg:my-16">
            <h1 className="display text-[clamp(3.7rem,7.4vw,7.25rem)] text-cream">
              <span className="block">Funding</span>
              <span className="block">Network</span>
            </h1>
            <p className="mt-8 max-w-md text-lg leading-8 text-cream/88">
              Connect with venture capital investors.
            </p>
            <hr className="rule mt-8 max-w-sm" />
            <p className="mt-6 max-w-sm text-[1.02rem] leading-7 text-gold">
              In partnership with {site.partner}
            </p>
          </div>
          <p className="text-[0.72rem] tracking-[0.2em] text-cream/70 uppercase">
            {site.domain}
          </p>
        </div>

        <div className="relative flex flex-col justify-between gap-14 bg-cream px-6 pt-14 pb-14 text-forest md:px-10 lg:px-12 lg:pt-32 lg:pb-16">
          <div>
            <Eyebrow>Open for founders</Eyebrow>
            <p className="display mt-6 max-w-sm text-[clamp(2.6rem,4vw,3.7rem)]">
              Bring the work.
            </p>
            <p className="mt-5 max-w-sm text-[1.05rem] leading-7 text-forest/80">
              A short application. A real read. Where there is a fit, an
              introduction to capital, and to {site.partner}.
            </p>
          </div>
          <div>
            <ol className="border-b border-forest/15">
              {doors.map((door) => (
                <li key={door.href} className="border-t border-forest/15">
                  <Link
                    href={door.href}
                    className="group flex items-baseline justify-between gap-4 py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="w-8 text-[0.7rem] tracking-[0.16em] text-bronze">
                        {door.n}
                      </span>
                      <span className="font-serif text-[1.65rem] tracking-[-0.03em]">
                        {door.title}
                      </span>
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="hidden text-sm text-forest/60 xl:inline">
                        {door.hint}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-gold transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            <ButtonLink href="/apply" className="mt-8 w-full">
              Apply for funding
            </ButtonLink>
          </div>
        </div>
      </section>

      <section id="practice" className="bg-ivory">
        <div className={`${wrap} py-24 md:py-32`}>
          <Eyebrow>The practice</Eyebrow>
          <h2 className="display mt-6 max-w-4xl text-[clamp(2.6rem,5.2vw,4.6rem)] text-pretty">
            We back founders who are already building.
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-forest/80">
            Funding Network is a founder community for people building companies
            that can carry venture capital. We are partnered with {site.partner}.
            Youth is welcome here. The work is what we fund.
          </p>
          <ol className="mt-16 border-t border-forest/15">
            {standards.map((item) => (
              <li
                key={item.n}
                className="grid grid-cols-1 gap-4 border-b border-forest/15 py-10 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <span className="font-serif text-2xl text-bronze md:col-span-1">
                  {item.n}
                </span>
                <h3 className="font-serif text-3xl tracking-[-0.03em] md:col-span-4">
                  {item.title}
                </h3>
                <p className="text-base leading-7 text-forest/80 md:col-span-7">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="path" className="bg-forest text-cream">
        <div className={`${wrap} py-24 md:py-32`}>
          <Eyebrow tone="forest">The network</Eyebrow>
          <h2 className="display mt-6 max-w-3xl text-[clamp(2.7rem,5vw,4.5rem)] text-pretty">
            One line, from the work to the capital.
          </h2>
          <ol className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
            <div
              className="absolute top-2 bottom-2 left-[4px] w-px bg-gold/70 md:hidden"
              aria-hidden="true"
            />
            <div
              className="absolute top-[5px] right-[16%] left-[16%] hidden h-px bg-gold/80 md:block"
              aria-hidden="true"
            />
            {nodes.map((node) => (
              <li key={node.title} className="relative pl-8 md:pl-0">
                <span className="absolute top-0.5 left-0 z-10 size-2.5 rounded-full bg-gold ring-4 ring-forest md:static md:block" />
                <h3 className="font-serif text-[1.85rem] tracking-[-0.03em] md:mt-6">
                  {node.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-cream/75">
                  {node.body}
                </p>
              </li>
            ))}
          </ol>

          <ol className="mt-20 divide-y divide-cream/15 border-y border-cream/15">
            {steps.map((step) => (
              <li
                key={step.n}
                className="grid gap-3 py-8 md:grid-cols-[6rem_14rem_1fr] md:items-baseline md:gap-8"
              >
                <span className="font-serif text-3xl text-gold">{step.n}</span>
                <h3 className="font-serif text-3xl tracking-[-0.03em]">{step.title}</h3>
                <p className="max-w-xl text-base leading-7 text-cream/75">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12">
            <ButtonLink href="/apply" tone="gold">
              Start an application
            </ButtonLink>
          </div>
        </div>
      </section>

      <section id="attention" className="bg-cream">
        <div className={`${wrap} py-24 md:py-32`}>
          <Eyebrow>Attention</Eyebrow>
          <h2 className="display mt-6 max-w-3xl text-[clamp(2.6rem,5vw,4.4rem)]">
            Where we pay attention.
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-forest/80">
            Sector is a map, not a gate. A company outside this list is still
            welcome. The work decides.
          </p>
          <ul className="mt-14 grid border-t border-forest/15 sm:grid-cols-2">
            {sectors.map((sector) => (
              <li
                key={sector.name}
                className="border-b border-forest/15 sm:odd:border-r sm:odd:border-forest/15"
              >
                <div className="group flex items-baseline justify-between gap-6 px-5 py-6 transition-colors duration-200 hover:bg-forest hover:text-cream">
                  <span className="font-serif text-[1.65rem] leading-none tracking-[-0.03em]">
                    {sector.name}
                  </span>
                  <span className="text-right text-[0.68rem] tracking-[0.14em] text-bronze uppercase group-hover:text-gold">
                    {sector.note}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="partnership"
        className="grid border-t border-forest/10 lg:grid-cols-2"
      >
        <div className="bg-ivory px-6 py-20 md:px-10 md:py-28 lg:px-16">
          <Eyebrow>The partnership</Eyebrow>
          <h2 className="display mt-6 text-[clamp(2.6rem,4.6vw,4.2rem)] text-pretty">
            {site.partner}
          </h2>
          <div className="mt-8 max-w-xl space-y-5 text-base leading-7 text-forest/80">
            <p>
              Funding Network is the founder community. {site.partner} is the
              venture firm we are partnered with, an early-stage practice active
              in India and the United States.
            </p>
            <p>
              Founders come here to be read. When a company is ready for that
              firm, this is the introduction. The names stay distinct on
              purpose. One is the door. One is the partnership on the other
              side of it.
            </p>
          </div>
          <Link
            href="/thesis"
            className="mt-10 inline-block text-sm tracking-[0.14em] text-forest uppercase underline decoration-gold underline-offset-[6px]"
          >
            Read the thesis
          </Link>
        </div>
        <div className="flex flex-col justify-between bg-forest px-6 py-16 text-cream md:px-12 md:py-20 lg:px-16">
          <Mark className="size-8 text-gold" />
          <div className="my-16">
            <p className="text-[0.72rem] font-medium tracking-[0.22em] text-gold uppercase">
              Powered by
            </p>
            <p className="display mt-5 text-[clamp(2.5rem,4vw,3.8rem)]">
              {site.partner}
            </p>
            <hr className="rule mt-8 max-w-xs" />
            <ul className="mt-8 space-y-3 text-base text-cream/80">
              <li>Early-stage venture</li>
              <li>India and the United States</li>
              <li>Founders already at the work</li>
            </ul>
          </div>
          <p className="text-[0.72rem] tracking-[0.18em] text-cream/70 uppercase">
            {site.domain}
          </p>
        </div>
      </section>

      <section className="border-t border-forest/10 bg-cream">
        <div className={`${wrap} py-24 md:py-36`}>
          <Eyebrow>The invitation</Eyebrow>
          <h2 className="display mt-6 max-w-4xl text-[clamp(3rem,6vw,5.4rem)] text-pretty">
            If the work is real, write to us.
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-8 text-forest/80">
            The application is a letter. It takes a few minutes. We read every
            one.
          </p>
          <div className="mt-8 flex flex-col gap-3 text-base">
            <a
              href={`mailto:${site.email}`}
              className="w-fit text-forest underline decoration-gold underline-offset-[6px]"
            >
              {site.email}
            </a>
            <WhatsAppLink className="w-fit text-forest underline decoration-gold underline-offset-[6px]" />
          </div>
          <div className="mt-10">
            <ButtonLink href="/apply">Apply for funding</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
