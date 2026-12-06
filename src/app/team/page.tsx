import type { Metadata } from "next";
import { TeamCard } from "@/components/team/team-card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/data/site";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "Team",
  description: `Meet the five people behind ${site.name} — engineers, designers and marketers who do the work themselves.`,
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  const [founder, ...rest] = team;

  return (
    <>
      <PageHeader
        label="The people"
        title="Five people, no middle management."
        description={`When you call ${site.name}, you reach the person who actually does the work — not a support rep reading from a script.`}
      />

      <section className="bg-white py-16 sm:py-24">
        <Container className="space-y-8 lg:space-y-10">
          <Reveal>
            <TeamCard member={founder} variant="featured" />
          </Reveal>

          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
            {rest.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.06}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
