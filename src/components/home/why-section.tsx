import { Layers, ShieldCheck, Timer } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/data/site";

const reasons = [
  {
    icon: Layers,
    title: "Full-stack ownership",
    text: "Hosting, servers, networks and the software on top — handled by one accountable team, not five vendors.",
  },
  {
    icon: ShieldCheck,
    title: "Security-first setup",
    text: "Firewalls, hardened servers and monitored access from day one, not bolted on after an incident.",
  },
  {
    icon: Timer,
    title: "Real response times",
    text: "A dedicated point of contact who picks up — average first response under 15 minutes.",
  },
];

export function WhySection() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <SectionHeading
              label={`Why ${site.name}`}
              title="One team behind everything that keeps your business online."
            />
          </Reveal>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {reasons.map((reason, i) => (
            <li key={reason.title}>
              <Reveal delay={i * 0.07}>
                <div className="group flex gap-6 py-9 sm:gap-8 sm:py-11">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-mist text-azure transition-[background-color,color] duration-300 ease-out group-hover:bg-ink group-hover:text-sky">
                    <reason.icon className="size-6" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-[-0.02em]">
                      {reason.title}
                    </h3>
                    <p className="mt-2.5 max-w-md text-lg leading-relaxed text-ink-soft">
                      {reason.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
