import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

export function CloudMark({
  className,
  showStatus = true,
}: {
  className?: string;
  showStatus?: boolean;
}) {
  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      <Image
        src="/shortlogowithoutbg.png"
        alt=""
        width={48}
        height={48}
        className="size-full object-contain"
      />
    </span>
  );
}

type LogoProps = {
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
          "size-8 transition-transform duration-300 ease-out group-hover:-translate-y-0.5",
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
