import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { Eyebrow } from "@/components/eyebrow";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="bg-cream">
      <div className="mx-auto flex min-h-[80vh] max-w-3xl flex-col justify-center px-6 pt-32 pb-24">
        <Eyebrow>Missing page</Eyebrow>
        <h1 className="display mt-6 text-[clamp(3rem,6vw,5rem)] text-pretty">
          This page is not in the network.
        </h1>
        <p className="mt-6 max-w-md text-lg leading-8 text-forest/80">
          The address does not match anything we publish.
        </p>
        <div className="mt-10">
          <ButtonLink href="/">Back to Funding Network</ButtonLink>
        </div>
      </div>
    </section>
  );
}
