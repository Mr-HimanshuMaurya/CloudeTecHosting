import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

/**
 * ─────────────────────────────────────────────────────────────
 *  LOGO PLACEHOLDER — replace me when your real logo is ready.
 *
 *  Option A: edit the SVG path inside <CloudMark /> below.
 *  Option B: drop /public/logo.svg and swap <CloudMark /> for
 *            <Image src="/logo.svg" alt="" width={32} height={32} />
 *  Every place the logo appears (navbar, footer) uses this file.
 * ─────────────────────────────────────────────────────────────
 */
export function CloudMark({
  className,
  showStatus = true,
}: {
  className?: string;
  /** Show the little green "online" dot. Turn off for large decorative uses. */
  showStatus?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn("size-8 shrink-0", className)}
    >
      {/* cloud body with two "server rack" slots cut out */}
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9ZM7.5 12.4h8.2v1.5H7.5v-1.5Zm0 3h5.2v1.5H7.5v-1.5Z"
      />
      {/* "online" status light */}
      {showStatus ? (
        <circle cx="20.2" cy="6.2" r="2.2" fill="var(--color-signal)" />
      ) : null}
    </svg>
  );
}

type LogoProps = {
  /** "light" = white text for dark backgrounds, "dark" = navy text for light backgrounds. */
  tone?: "light" | "dark";
  className?: string;
};

export function Logo({ tone = "light", className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-full",
        tone === "light" ? "text-white" : "text-ink",
        className,
      )}
    >
      <CloudMark
        className={cn(
          "transition-transform duration-300 ease-out group-hover:-translate-y-0.5",
          tone === "light" ? "text-sky" : "text-azure",
        )}
      />
      <span
        translate="no"
        className="font-display text-[1.15rem] font-semibold tracking-[-0.02em]"
      >
        {site.name}
      </span>
    </Link>
  );
}
