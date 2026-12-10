"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/button-link";
import { Mark } from "@/components/mark";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { nav, site } from "@/lib/site";
import { cn } from "cn";

export function SiteHeader() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!home) return;
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = !home || scrolled || open;
  const onCream = home && !solid;

  return (
    <header
      className={cn(
        "no-print fixed inset-x-0 top-0 z-40 transition-colors duration-200",
        solid
          ? "border-b border-gold/25 bg-forest text-cream"
          : "bg-transparent text-cream",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-6 md:px-10 lg:px-14">
        <Link
          href="/"
          className="flex items-center gap-3 text-cream"
          aria-label={`${site.name} home`}
        >
          <Mark className="size-6 text-gold" />
          <span className="text-[0.74rem] font-medium tracking-[0.18em] uppercase">
            {site.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {nav
            .filter((item) => item.href !== "/apply")
            .map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-[0.74rem] font-medium tracking-[0.16em] uppercase transition-colors",
                    onCream
                      ? "text-forest hover:text-bronze"
                      : "text-cream/85 hover:text-gold",
                    active && (onCream ? "text-bronze" : "text-gold"),
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          <ButtonLink
            href="/apply"
            tone={onCream ? "solid" : "gold"}
            aria-current={pathname === "/apply" ? "page" : undefined}
          >
            Apply
          </ButtonLink>
        </nav>

        <button
          type="button"
          className="text-[0.74rem] font-medium tracking-[0.18em] text-cream uppercase lg:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div
          id="site-menu"
          className="fixed inset-x-0 top-16 bottom-0 z-30 bg-cream text-forest lg:hidden"
        >
          <nav
            className="flex h-full flex-col justify-between px-6 py-10"
            aria-label="Mobile"
          >
            <ul className="space-y-6">
              {nav.map((item) => (
                <li key={item.href} className="border-b border-forest/10 pb-6">
                  <Link
                    href={item.href}
                    className="block font-serif text-5xl tracking-[-0.03em]"
                    onClick={() => setOpenPath(null)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="space-y-4">
              <a
                href={`mailto:${site.email}`}
                className="block text-sm text-forest underline decoration-gold underline-offset-4"
              >
                {site.email}
              </a>
              <WhatsAppLink className="text-sm text-forest underline decoration-gold underline-offset-4" />
              <p className="text-[0.72rem] tracking-[0.16em] text-bronze uppercase">
                In partnership with {site.partner}
              </p>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
