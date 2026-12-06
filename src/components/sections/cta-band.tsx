import { ButtonLink } from "@/components/ui/button";
import { CloudBackdrop } from "@/components/ui/cloud-backdrop";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/data/site";

type CtaBandProps = {
  title: string;
  text: string;
  buttonLabel: string;
  href?: string;
};

/** Dark closing call-to-action. Reused on Home and Services. */
export function CtaBand({ title, text, buttonLabel, href = "/contact" }: CtaBandProps) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-24 text-white sm:py-32">
      <CloudBackdrop className="-z-10" />
      <Container>
        <Reveal>
          <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
              <h2 className="max-w-3xl text-[clamp(2.2rem,5vw,4.1rem)] leading-[1.03] font-semibold tracking-[-0.035em]">
                {title}
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl">
                {text}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href={href} variant="accent" size="lg">
                {buttonLabel}
              </ButtonLink>
              <ButtonLink href={site.whatsappHref} variant="outline-light" size="lg">
                WhatsApp us
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
