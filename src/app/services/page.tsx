import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { ServiceList } from "@/components/services/service-list";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description: `${site.name} services: web development, WordPress, Linux administration, VPS, dedicated and cloud hosting, networking, CCTV, firewall and AMC.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="What we run"
        title="Everything between your idea and it staying online."
        description="Eleven services, one accountable team. Pick one, or hand us the whole stack."
      />

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <ServiceList />
        </Container>
      </section>

      <CtaBand
        title="Not sure which service fits?"
        text="Tell us what's running today — we'll map out exactly what you need."
        buttonLabel="Start a conversation"
      />
    </>
  );
}
