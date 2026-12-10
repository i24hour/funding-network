export function Eyebrow({
  children,
  tone = "cream",
}: {
  children: React.ReactNode;
  tone?: "cream" | "forest";
}) {
  if (tone === "forest") {
    return (
      <p className="text-[0.72rem] font-medium tracking-[0.22em] text-gold uppercase">
        {children}
      </p>
    );
  }

  return (
    <p className="flex items-center gap-3 text-[0.72rem] font-medium tracking-[0.22em] text-forest uppercase">
      <span className="h-px w-8 bg-gold" aria-hidden="true" />
      {children}
    </p>
  );
}
