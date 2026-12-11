import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { Eyebrow } from "@/components/eyebrow";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thesis",
  description:
    "Funding Network backs ambitious young founders with real execution, in partnership with Nexus Venture Partners.",
};

export default function ThesisPage() {
  return (
    <article>
      <header className="bg-forest text-cream">
        <div className="mx-auto max-w-3xl px-6 pt-32 pb-20 md:px-10 md:pt-40 md:pb-28">
          <Eyebrow tone="forest">Our thesis</Eyebrow>
          <h1 className="display mt-6 text-[clamp(3.4rem,7vw,6.2rem)] text-pretty">
            We back execution.
          </h1>
          <hr className="rule mt-10 max-w-xs" />
          <p className="mt-6 text-gold">In partnership with {site.partner}</p>
        </div>
      </header>

      <div className="bg-cream">
        <div className="mx-auto max-w-[40rem] px-6 py-16 md:py-24">
          <div className="space-y-7 text-[1.125rem] leading-8 text-forest/85">
            <p>
              We are looking for a specific kind of founder: ambitious,
              relentless, and already in motion. You may be young or building
              your first company, but your product is already taking shape and
              you are solving a real problem for real users.
            </p>
            <p>
              Funding Network was built for you. We are a founder community with
              one clear mission: connecting high-potential early-stage companies
              directly with venture capital. Our partnership with {site.partner}{" "}
              gives standout founders a direct path to institutional backing.
            </p>
            <p>
              We welcome young and first-time founders, regardless of background
              or pedigree. What matters is the work. If you are building
              something real and pushing forward every day, you belong here.
            </p>
            <p>What we look for is straightforward.</p>
            <p>
              We want to see tangible progress: a product people can use, early
              customers who keep coming back, initial revenue, or a working
              prototype that proves you can build what you envision—paired with
              a clear understanding of your market.
            </p>
          </div>

          <blockquote className="pull my-14 text-[clamp(1.8rem,3vw,2.45rem)] text-forest">
            Great outcomes are built on great companies. Focus on creating
            lasting value, and the returns will follow.
          </blockquote>

          <div className="space-y-7 text-[1.125rem] leading-8 text-forest/85">
            <p>
              We are unapologetically ambitious about scale. Funding Network is
              designed for founders aiming to build category-defining
              businesses—companies large enough to transform industries and
              generate meaningful venture returns.
            </p>
            <p>
              {site.partner} is a leading early-stage venture firm active across
              India and the United States. When a company in our network is
              ready for institutional funding, we make the introduction
              directly. If it is not the right fit, we will tell you honestly
              and quickly.
            </p>
            <p>
              All we ask for is clear writing, an honest look at where you stand
              today, and a focused conversation about where you are headed.
            </p>
            <p>
              If this sounds like the kind of partner you are looking for, we
              would love to hear from you.
            </p>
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
