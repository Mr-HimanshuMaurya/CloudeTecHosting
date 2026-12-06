import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { services } from "@/data/services";
import { navLinks, site } from "@/data/site";

const linkClass =
  "text-white/65 transition-colors duration-200 ease-out hover:text-white";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink text-white">
      <Container className="relative pt-20 pb-10 sm:pt-24">
        <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr_1.6fr]">
          <div>
            <Link
              href="/"
              aria-label={`${site.name} — home`}
              className="inline-block"
            >
              <Image
                src="/newfulllogo.png"
                alt="CloudTech Logo"
                width={250}
                height={100}
                priority
                className="h-auto w-52 object-contain object-left"
              />
            </Link>

            <p className="mt-5 max-w-xs text-lg leading-snug text-white/70">
              {site.tagline}
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-display text-base font-semibold text-white">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link href={`/services#${service.id}`} className={linkClass}>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Contact
            </h3>
            <ul className="mt-5 space-y-3.5">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className={`${linkClass} flex items-start gap-3`}
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-sky" />
                  <span className="break-words">{site.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.phoneHref}
                  className={`${linkClass} flex items-center gap-3`}
                >
                  <Phone className="size-4 shrink-0 text-sky" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} flex items-center gap-3`}
                >
                  <MessageCircle className="size-4 shrink-0 text-sky" />
                  WhatsApp us
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/65">
                <MapPin className="size-4 shrink-0 text-sky" />
                {site.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <p>Built in-house by {site.builtBy}</p>
        </div>
      </Container>

      {/* Oversized wordmark — decorative */}
      <p
        aria-hidden
        className="pointer-events-none -mb-[0.18em] select-none text-center font-display text-[clamp(3rem,13.5vw,12rem)] leading-none font-semibold tracking-[-0.05em] text-white/[0.04]"
      >
        {site.name}
      </p>
    </footer>
  );
}
