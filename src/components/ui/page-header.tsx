import { Container } from "./container";
import { Eyebrow } from "./eyebrow";

type PageHeaderProps = {
  label: string;
  title: string;
  description?: string;
};

/**
 * Top block for inner pages (About, Services, Team, Contact).
 * Uses CSS `animate-rise` instead of JS so it plays instantly on load.
 */
export function PageHeader({ label, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-mist pt-36 pb-16 sm:pt-44 sm:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-[10%] size-[520px] rounded-full bg-sky/30 blur-[120px]"
      />
      <Container className="relative">
        <div className="animate-rise">
          <Eyebrow>{label}</Eyebrow>
        </div>
        <h1
          className="animate-rise mt-5 max-w-5xl text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.03] tracking-[-0.035em]"
          style={{ animationDelay: "80ms" }}
        >
          {title}
        </h1>
        {description ? (
          <p
            className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl"
            style={{ animationDelay: "160ms" }}
          >
            {description}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
