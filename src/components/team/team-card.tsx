import { CloudMark } from "@/components/brand/logo";
import type { TeamMember } from "@/data/team";
import { cn } from "@/lib/cn";

type TeamCardProps = {
  member: TeamMember;
  /** "featured" = large dark horizontal card (used for the founder). */
  variant?: "default" | "featured";
};

/**
 * Photo placeholder = gradient monogram tile.
 * To use real photos later, replace the tile <div> with <Image src=… fill className="object-cover" />.
 */
export function TeamCard({ member, variant = "default" }: TeamCardProps) {
  const featured = variant === "featured";

  return (
    <article
      className={cn(
        "group flex h-full flex-col",
        featured &&
          "gap-8 rounded-3xl bg-ink p-5 text-white sm:p-6 md:flex-row md:items-center md:gap-10",
      )}
    >
      <div
        className={cn(
          "relative grid shrink-0 place-items-center overflow-hidden rounded-[1.4rem] bg-gradient-to-br text-white",
          member.tone,
          featured ? "aspect-[5/4] md:aspect-square md:w-64 lg:w-72" : "aspect-[5/4] w-full",
        )}
      >
        <CloudMark
          showStatus={false}
          className="absolute -right-8 -bottom-10 size-44 text-white/10"
        />
        <span className="relative font-display text-7xl font-semibold tracking-[-0.05em] transition-transform duration-500 ease-out group-hover:scale-105">
          {member.initials}
        </span>
      </div>

      <div className={cn(!featured && "mt-6", featured && "max-w-xl md:pr-4")}>
        <h3 className="text-2xl font-semibold tracking-[-0.02em]">{member.name}</h3>
        <p className={cn("mt-1 font-medium", featured ? "text-sky" : "text-azure")}>
          {member.role}
        </p>
        <p
          className={cn(
            "mt-4 leading-relaxed",
            featured ? "text-white/70" : "text-ink-soft",
          )}
        >
          {member.bio}
        </p>
        <p
          className={cn(
            "mt-5 inline-flex rounded-full px-3.5 py-1.5 text-sm",
            featured ? "bg-white/10 text-white/80" : "bg-mist text-ink-soft",
          )}
        >
          {member.expertise}
        </p>
      </div>
    </article>
  );
}
