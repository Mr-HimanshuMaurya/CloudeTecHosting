import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

export default function NotFound() {
  return (
    <section className="bg-mist pt-44 pb-28 sm:pt-52 sm:pb-36">
      <Container>
        <div className="animate-rise">
          <Eyebrow>Error 404</Eyebrow>
        </div>
        <h1
          className="animate-rise mt-5 max-w-3xl text-[clamp(2.4rem,6vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.035em]"
          style={{ animationDelay: "80ms" }}
        >
          That page isn&apos;t here.
        </h1>
        <p
          className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-ink-soft"
          style={{ animationDelay: "160ms" }}
        >
          The link may be old, or the address mistyped. Head back home or tell us
          what you were looking for.
        </p>
        <div
          className="animate-rise mt-10 flex flex-wrap gap-3"
          style={{ animationDelay: "240ms" }}
        >
          <ButtonLink href="/" variant="primary" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline" size="lg">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
