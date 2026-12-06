import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Talk to ${site.name} about your servers, hosting, networking or web project. We usually reply within a working day.`,
  alternates: { canonical: "/contact" },
};

const details = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: site.phone, href: site.whatsappHref },
  { icon: MapPin, label: "Based in", value: site.location },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Get in touch"
        title="Let’s talk about what you’re running."
        description="Share a few details and we'll get back to you — usually within a working day."
      />

      <section className="bg-white py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <ul className="space-y-7">
              {details.map((item) => {
                const body = (
                  <>
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-mist text-azure transition-[background-color,color] duration-300 ease-out group-hover:bg-ink group-hover:text-sky">
                      <item.icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-ink-soft">{item.label}</span>
                      <span className="mt-0.5 block text-lg font-medium break-words">
                        {item.value}
                      </span>
                    </span>
                  </>
                );
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        {...(item.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="group flex items-center gap-4"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="group flex items-center gap-4">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <Suspense
              fallback={<div className="min-h-[34rem] rounded-3xl bg-mist" aria-hidden />}
            >
              <ContactForm />
            </Suspense>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
