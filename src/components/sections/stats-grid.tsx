import { Counter } from "@/components/ui/counter";
import { stats } from "@/data/site";
import { cn } from "@/lib/cn";

type StatsGridProps = {
  /** "panel" = white card on a light page, "dark" = navy block on dark. */
  tone?: "panel" | "dark";
  className?: string;
};

/** The four headline numbers. Shared by Home and About. */
export function StatsGrid({ tone = "panel", className }: StatsGridProps) {
  const dark = tone === "dark";
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-3xl border lg:grid-cols-4",
        dark
          ? "border-white/10 bg-white/10"
          : "border-line bg-line shadow-[0_30px_60px_-30px_rgb(11_29_49/0.25)]",
        className,
      )}
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={cn(
            "flex flex-col-reverse justify-end gap-2 px-6 py-8 sm:px-8 sm:py-10",
            dark ? "bg-deep" : "bg-white",
          )}
        >
          <dt className={cn("text-[0.95rem]", dark ? "text-white/65" : "text-ink-soft")}>
            {stat.label}
          </dt>
          <dd
            className={cn(
              "font-display text-[clamp(2.1rem,4vw,3.4rem)] leading-none font-semibold tracking-[-0.03em]",
              dark ? "text-white" : "text-ink",
            )}
          >
            <Counter
              value={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
              decimals={stat.decimals}
            />
          </dd>
        </div>
      ))}
    </dl>
  );
}
