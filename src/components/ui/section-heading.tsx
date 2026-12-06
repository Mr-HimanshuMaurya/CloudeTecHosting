import { cn } from "@/lib/cn";
import { Eyebrow } from "./eyebrow";

type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  className?: string;
};

/** Label + h2 (+ optional paragraph). Left-aligned by design. */
export function SectionHeading({
  label,
  title,
  description,
  tone = "light",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Eyebrow tone={tone}>{label}</Eyebrow>
      <h2
        className={cn(
          "mt-5 text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]",
          tone === "light" ? "text-ink" : "text-white",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 max-w-2xl text-lg leading-relaxed",
            tone === "light" ? "text-ink-soft" : "text-white/70",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
