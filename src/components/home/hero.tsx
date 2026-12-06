import { CloudBackdrop } from "@/components/ui/cloud-backdrop";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { site } from "@/data/site";
import { StatusBoard } from "./status-board";

const HEADLINE = site.tagline.split(" ");

/**
 * The one orchestrated moment on the site: headline words rise through a mask,
 * then everything else settles in behind them. All CSS-driven, so it plays
 * immediately on load (even before React hydrates) and never blocks LCP.
 */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_70%_0%,var(--color-deep),var(--color-ink)_62%)]"
      />
      <CloudBackdrop className="-z-10" />

      <Container className="relative grid min-h-svh items-center gap-14 pt-36 pb-44 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <p
            className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.06] py-1.5 pr-4 pl-3 text-sm text-white/80"
            style={{ animationDelay: "120ms" }}
          >
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal/70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-signal" />
            </span>
            Systems operational — Managed IT since 2024
          </p>

          <h1
            aria-label={site.tagline}
            className="mt-8 text-[clamp(2.6rem,6vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.04em]"
          >
            {HEADLINE.map((word, i) => (
              <span
                key={`${word}-${i}`}
                aria-hidden
                className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom"
              >
                <span
                  className="inline-block animate-word-up"
                  style={{ animationDelay: `${260 + i * 70}ms` }}
                >
                  {word}
                </span>
                {i < HEADLINE.length - 1 ? " " : null}
              </span>
            ))}
          </h1>

          <p
            className="animate-rise mt-8 max-w-xl text-lg leading-relaxed text-white/72 sm:text-xl"
            style={{ animationDelay: "800ms" }}
          >
            We design, deploy and manage the systems behind growing businesses —
            servers, networks, hosting and the software that runs on top of them.
            One team, one point of contact, zero finger-pointing between vendors.
          </p>

          <div
            className="animate-rise mt-10 flex flex-wrap gap-3"
            style={{ animationDelay: "920ms" }}
          >
            <ButtonLink href="/contact" variant="accent" size="lg">
              Talk to our team
            </ButtonLink>
            <ButtonLink href="/services" variant="outline-light" size="lg">
              View services
            </ButtonLink>
          </div>
        </div>

        <div
          className="animate-rise mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end"
          style={{ animationDelay: "560ms" }}
        >
          <StatusBoard />
        </div>
      </Container>

      <div
        aria-hidden
        className="absolute bottom-28 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-xs text-white/50 md:flex"
      >
        <span>Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-0 bg-sky animate-scroll-hint" />
        </span>
      </div>
    </section>
  );
}
