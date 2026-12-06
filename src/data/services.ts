import {
  Blocks,
  CalendarCheck,
  Cctv,
  Cloud,
  CodeXml,
  HardDrive,
  Monitor,
  Network,
  Server,
  ShieldCheck,
  Terminal,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  /** URL-safe id — used for #hash links and the contact form preselect (?service=). */
  id: string;
  /** Display index, e.g. "SVC/01". */
  index: string;
  name: string;
  short: string;
  detail: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: "website-development",
    index: "SVC/01",
    name: "Website Development",
    short:
      "Custom-built, fast-loading websites and web apps — not templated builders.",
    detail:
      "From marketing sites to full-stack web applications, built and shipped by engineers who also run the servers they'll live on.",
    icon: CodeXml,
  },
  {
    id: "wordpress",
    index: "SVC/02",
    name: "WordPress",
    short:
      "Custom themes, plugin development, migrations and performance hardening.",
    detail:
      "We build and maintain WordPress sites that stay fast and secure — custom theme development, plugin fixes, speed optimisation and malware cleanup.",
    icon: Blocks,
  },
  {
    id: "linux-server-administration",
    index: "SVC/03",
    name: "Linux Server Administration",
    short:
      "Provisioning, hardening, patching and 24/7 monitoring of Linux systems.",
    detail:
      "End-to-end server lifecycle management — from initial hardening to ongoing patch cycles, backups and incident response.",
    icon: Terminal,
  },
  {
    id: "vps-hosting",
    index: "SVC/04",
    name: "VPS Hosting",
    short:
      "Isolated virtual servers, tuned for your stack, provisioned in hours not days.",
    detail:
      "Right-sized virtual private servers with resource isolation, snapshotting and migration support — scaled up as you grow.",
    icon: Server,
  },
  {
    id: "dedicated-server",
    index: "SVC/05",
    name: "Dedicated Server",
    short:
      "Full physical machines for workloads that need raw, uncontested performance.",
    detail:
      "Bare-metal servers configured, secured and monitored by our team, ideal for high-traffic apps and databases.",
    icon: HardDrive,
  },
  {
    id: "cloud-hosting",
    index: "SVC/06",
    name: "Cloud Hosting",
    short:
      "Elastic, redundant hosting architecture built to absorb traffic spikes.",
    detail:
      "Cloud infrastructure design with load balancing, auto-scaling and redundancy so growth doesn't mean downtime.",
    icon: Cloud,
  },
  {
    id: "desktop-support",
    index: "SVC/07",
    name: "Desktop Support",
    short:
      "On-call and on-site troubleshooting for your team's everyday hardware.",
    detail:
      "Fast turnaround support for workstations, OS issues, software installs and general IT troubleshooting.",
    icon: Monitor,
  },
  {
    id: "networking",
    index: "SVC/08",
    name: "Networking",
    short: "LAN/WAN design, structured cabling and network performance tuning.",
    detail:
      "Office and data-center networking — design, cabling, switching and Wi-Fi coverage built for reliability.",
    icon: Network,
  },
  {
    id: "cctv",
    index: "SVC/09",
    name: "CCTV",
    short: "Surveillance systems designed, installed and remotely monitored.",
    detail:
      "IP and analog CCTV installation with remote viewing setup, storage planning and maintenance.",
    icon: Cctv,
  },
  {
    id: "firewall",
    index: "SVC/10",
    name: "Firewall",
    short:
      "Perimeter security configured around how your business actually works.",
    detail:
      "Firewall selection, configuration and ongoing rule management to keep threats out without blocking real work.",
    icon: ShieldCheck,
  },
  {
    id: "amc",
    index: "SVC/11",
    name: "AMC",
    short: "Annual maintenance contracts — predictable cost, proactive upkeep.",
    detail:
      "Scheduled maintenance, priority support and proactive monitoring under a single yearly contract, no surprise bills.",
    icon: CalendarCheck,
  },
];
