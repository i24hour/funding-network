import { site } from "@/lib/site";
import { cn } from "cn";

export function WhatsAppLink({ className }: { className?: string }) {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Message ${site.phone} on WhatsApp`}
      className={cn("inline-flex items-baseline gap-2", className)}
    >
      <span>{site.phone}</span>
      <span className="text-[0.68rem] tracking-[0.16em] uppercase opacity-70">
        WhatsApp
      </span>
    </a>
  );
}
