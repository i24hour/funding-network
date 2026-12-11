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
        <Eyebrow>404</Eyebrow>
        <h1 className="display mt-6 text-[clamp(3rem,6vw,5rem)] text-pretty">
          Page not found.
        </h1>
        <p className="mt-6 max-w-md text-lg leading-8 text-forest/80">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="mt-10">
          <ButtonLink href="/">Return home</ButtonLink>
        </div>
      </div>
    </section>
  );
}
