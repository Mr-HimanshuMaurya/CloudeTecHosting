import { cn } from "@/lib/cn";

/** Small section label — sentence case, no shouting. */
export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  /** "light" = for light backgrounds, "dark" = for dark backgrounds. */
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 text-[0.95rem] font-medium",
        tone === "light" ? "text-azure" : "text-sky",
        className,
      )}
    >
      <span aria-hidden className="h-px w-6 bg-current" />
      {children}
    </p>
  );
}
