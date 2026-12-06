import { Building2, Compass, Headset } from "lucide-react";
import type { Metadata } from "next";
import { StatsGrid } from "@/components/sections/stats-grid";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `Why ${site.name} exists: one accountable team for servers, networks, hosting and the software on top.`,
  alternates: { canonical: "/about" },
};

const cards = [
  {
    icon: Compass,
    title: "Our approach",
    text: "We design infrastructure around how your business actually operates, not a one-size template. Every setup starts with an honest audit of what you have.",
  },
  {
    icon: Building2,
    title: "Who we work with",
    text: "Small and mid-sized businesses that need enterprise-grade reliability without an in-house IT department to run it.",
  },
  {
    icon: Headset,
    title: "How we work",
    text: "Direct access to the engineer handling your account — not a ticket queue. Most issues get a real response in under 15 minutes.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About us"
        title={`We started ${site.name} because IT support shouldn’t feel like a black box.`}
      />

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="max-w-md text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.2] font-semibold tracking-[-0.02em] font-display">
              One team, one point of contact, zero finger-pointing between vendors.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl sm:leading-relaxed">
              We design, deploy and manage the systems behind growing businesses —
              servers, networks, hosting and the software that runs on top of them.
              One team, one point of contact, zero finger-pointing between vendors.
              Most businesses end up juggling a web developer, a hosting provider,
              a networking vendor and a security consultant — none of whom talk to
              each other. We built {site.name} to be all four, under one roof,
              with one number to call.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white pb-24 sm:pb-32">
        <Container>
          <div className="grid gap-5 md:grid-cols-3">
            {cards.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.07}>
                <div className="group h-full rounded-3xl bg-mist p-8 sm:p-9">
                  <span className="grid size-14 place-items-center rounded-2xl bg-white text-azure shadow-sm transition-[background-color,color] duration-300 ease-out group-hover:bg-ink group-hover:text-sky">
                    <card.icon className="size-6" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-10 text-2xl font-semibold tracking-[-0.02em]">
                    {card.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-20 sm:py-24">
        <Container>
          <Reveal>
            <StatsGrid tone="dark" />
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <Container>
          <Reveal>
            <Eyebrow>Our principle</Eyebrow>
            <blockquote className="mt-8">
              <p className="max-w-5xl text-[clamp(2rem,5vw,4.25rem)] leading-[1.04] font-semibold tracking-[-0.035em] font-display text-balance">
                “If it’s not documented and monitored, it’s not actually managed.”
              </p>
            </blockquote>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
              Every server we touch gets documented configuration, scheduled
              backups and active monitoring — before we consider the job done, not
              after something breaks.
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
