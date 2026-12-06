import { Hero } from "@/components/home/hero";
import { ServicesPreview } from "@/components/home/services-preview";
import { TeamPreview } from "@/components/home/team-preview";
import { WhySection } from "@/components/home/why-section";
import { CtaBand } from "@/components/sections/cta-band";
import { StatsGrid } from "@/components/sections/stats-grid";
import { Container } from "@/components/ui/container";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Stats panel overlaps the bottom edge of the hero */}
      <section className="relative z-10 -mt-20 bg-[linear-gradient(to_bottom,transparent_50%,white_50%)]">
        <Container>
          <StatsGrid />
        </Container>
      </section>

      <WhySection />
      <ServicesPreview />
      <TeamPreview />
      <CtaBand
        title="Ready to stop managing servers yourself?"
        text="Tell us what you're running today — we'll tell you exactly what it needs."
        buttonLabel="Get in touch"
      />
    </>
  );
}
