import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { Eyebrow } from "@/components/eyebrow";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thesis",
  description:
    "Funding Network funds the work: young founders with something already in the world, in partnership with Nexus Venture Partners.",
};

export default function ThesisPage() {
  return (
    <article>
      <header className="bg-forest text-cream">
        <div className="mx-auto max-w-3xl px-6 pt-32 pb-20 md:px-10 md:pt-40 md:pb-28">
          <Eyebrow tone="forest">A letter to founders</Eyebrow>
          <h1 className="display mt-6 text-[clamp(3.4rem,7vw,6.2rem)] text-pretty">
            We fund the work.
          </h1>
          <hr className="rule mt-10 max-w-xs" />
          <p className="mt-6 text-gold">In partnership with {site.partner}</p>
        </div>
      </header>

      <div className="bg-cream">
        <div className="mx-auto max-w-[40rem] px-6 py-16 md:py-24">
          <div className="space-y-7 text-[1.125rem] leading-8 text-forest/85">
            <p>
              There is a founder we are looking for. They are young, or they
              are new to this, and they are already tired in the useful way:
              the product is in someone&apos;s hands, the week has a shape, and
              the problem is no longer theoretical.
            </p>
            <p>
              Funding Network exists for that person. It is a founder community
              with one job: to connect serious early companies with venture
              capital. We are partnered with {site.partner}. That partnership
              is the reason the door is worth walking through.
            </p>
            <p>
              Youth is welcome here. The work is what we fund. A founder at the
              start, with customers, is who this room was built for. Potential
              with nothing in the world can wait.
            </p>
            <p>What we need to see is plain.</p>
            <p>
              Something in the world. A product a person can use. A customer
              who stayed. Revenue, if you have it. A prototype, if that is the
              honest stage, as long as it proves you can build the thing you
              describe. A market you can explain in your own words.
            </p>
          </div>

          <blockquote className="pull my-14 text-[clamp(1.8rem,3vw,2.45rem)] text-forest">
            Wealth is a reasonable thing to want. It follows the company. It
            does not replace it.
          </blockquote>

          <div className="space-y-7 text-[1.125rem] leading-8 text-forest/85">
            <p>
              We are ambitious about outcomes. This network is for companies
              that can become large: large enough to change a founder&apos;s
              life, and large enough to return capital properly. The company is
              the strategy.
            </p>
            <p>
              {site.partner} is an early-stage firm active in India and the
              United States. When a company that comes through Funding Network
              belongs in that practice, we make the introduction. When it does
              not, we say so. A clear answer is part of what we owe you.
            </p>
            <p>
              We will ask for plain writing, a conversation, and the truth
              about what exists today. We keep the meeting we mean to remember.
              We leave the vocabulary to you.
            </p>
            <p>If that is the room you have been looking for, write to us.</p>
          </div>

          <div className="mt-16 border-t border-gold pt-8">
            <p className="font-serif text-3xl tracking-[-0.03em]">Funding Network</p>
            <p className="mt-3 text-[0.75rem] tracking-[0.16em] text-bronze uppercase">
              In partnership with {site.partner}
            </p>
            <div className="mt-8">
              <ButtonLink href="/apply">Apply for funding</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
