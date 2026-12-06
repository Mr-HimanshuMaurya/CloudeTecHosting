import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { TeamCard } from "@/components/team/team-card";
import { team } from "@/data/team";

export function TeamPreview() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              label="The people behind it"
              title="A small team, deliberately."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/team"
              className="group inline-flex items-center gap-2 pb-1 font-medium text-ink"
            >
              <span className="border-b border-ink/25 transition-colors duration-200 group-hover:border-ink">
                Meet the full team
              </span>
              <ArrowUpRight className="size-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {team.slice(0, 3).map((member, i) => (
            <Reveal key={member.name} delay={i * 0.08}>
              <TeamCard member={member} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
