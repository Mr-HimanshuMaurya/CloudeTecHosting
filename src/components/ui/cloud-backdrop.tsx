import { cn } from "@/lib/cn";

/**
 * Slow-drifting "cloud" glows + faint grid for dark sections (hero, CTA).
 * Pure CSS (transform only) so it stays smooth even while the page hydrates.
 */
export function CloudBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div className="absolute -top-1/4 -left-[10%] h-[70%] w-[60%] rounded-full bg-sky/20 blur-[110px] will-change-transform animate-drift-a" />
      <div className="absolute top-[8%] -right-[15%] h-[80%] w-[55%] rounded-full bg-azure/30 blur-[120px] will-change-transform animate-drift-b" />
      <div className="absolute -bottom-[30%] left-[25%] h-[60%] w-[50%] rounded-full bg-sky/10 blur-[100px] will-change-transform animate-drift-a [animation-delay:-12s]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.045)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
    </div>
  );
}
