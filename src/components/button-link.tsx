import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

const tones = {
  solid:
    "h-12 rounded-none border-transparent bg-forest px-7 text-[0.78rem] font-medium tracking-[0.16em] text-cream uppercase shadow-none hover:bg-forest-lift",
  gold: "h-12 rounded-none border-gold/75 bg-transparent px-7 text-[0.78rem] font-medium tracking-[0.16em] text-gold uppercase shadow-none hover:bg-gold hover:text-ink",
  ghost:
    "h-12 rounded-none border-forest/25 bg-transparent px-7 text-[0.78rem] font-medium tracking-[0.16em] text-forest uppercase shadow-none hover:border-forest hover:bg-forest hover:text-cream",
} as const;

export function ButtonLink({
  tone = "solid",
  className,
  ...props
}: React.ComponentProps<typeof Link> & {
  tone?: keyof typeof tones;
}) {
  return (
    <Link
      className={cn(
        buttonVariants({ variant: "default", size: "lg" }),
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
