/**
 * Single source of truth for brand + contact details.
 * Edit here once; navbar, footer, contact page, SEO and form all update.
 */
export const site = {
  name: "CloudTecHosting",
  tagline: "Infrastructure that stays up while you build.",
  title: "CloudTecHosting | Managed IT, Cloud & Web Infrastructure",
  description:
    "CloudTecHosting — end-to-end IT infrastructure, hosting, networking, security and web development for growing businesses.",
  // TODO: confirm the final domain (set NEXT_PUBLIC_SITE_URL in production).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cloudtechosting.com",
  email: "cloudtechostingofficial@gmail.com",
  phone: "+91 7011022899",
  phoneHref: "tel:+917011022899",
  whatsappHref:
    "https://wa.me/917011022899?text=Hi%20CloudTecHosting%2C%20I%27d%20like%20to%20talk%20about%20my%20setup.",
  location: "India — remote support nationwide",
  copyrightYear: 2026,
  builtBy: "Team CloudTecHosting",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
] as const;

export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
};

export const stats: Stat[] = [
  { value: 120, suffix: "+", label: "Servers monitored" },
  { value: 15, prefix: "< ", suffix: " min", label: "Avg. response time" },
  { value: 99.9, suffix: "%", decimals: 1, label: "Uptime delivered" },
  { value: 94, suffix: "%", label: "Client retention" },
];
