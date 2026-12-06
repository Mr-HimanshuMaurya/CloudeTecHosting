import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";

/** First six services as a bordered matrix; each cell fills navy on hover. */
export function ServicesPreview() {
  return (
    <section className="bg-mist py-24 sm:py-32">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              label="What we run"
              title="Eleven services. One phone call."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 pb-1 font-medium text-ink"
            >
              <span className="border-b border-ink/25 transition-colors duration-200 group-hover:border-ink">
                See all services
              </span>
              <ArrowUpRight className="size-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <li key={service.id} className="bg-white">
                <Link
                  href={`/services#${service.id}`}
                  className="group flex h-full min-h-64 flex-col justify-between gap-12 p-7 transition-colors duration-300 ease-out hover:bg-ink sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <service.icon
                      className="size-8 text-azure transition-colors duration-300 ease-out group-hover:text-sky"
                      strokeWidth={1.5}
                    />
                    <span className="text-sm text-ink-soft/70 tabular-nums transition-colors duration-300 group-hover:text-white/50">
                      {service.index}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-[1.4rem] font-semibold tracking-[-0.02em] transition-colors duration-300 group-hover:text-white">
                      {service.name}
                    </h3>
                    <p className="mt-2.5 leading-relaxed text-ink-soft transition-colors duration-300 group-hover:text-white/65">
                      {service.short}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
