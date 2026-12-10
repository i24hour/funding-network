import { cn } from "cn";

export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("size-6", className)}
      fill="none"
    >
      <path
        d="M6.5 24.5 16 7.5l9.5 17H6.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <circle cx="6.5" cy="24.5" r="1.7" fill="currentColor" />
      <circle cx="16" cy="7.5" r="1.7" fill="currentColor" />
      <circle cx="25.5" cy="24.5" r="1.7" fill="currentColor" />
    </svg>
  );
}
