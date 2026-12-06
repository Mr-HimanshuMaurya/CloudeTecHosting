export type TeamMember = {
  name: string;
  initials: string;
  role: string;
  expertise: string;
  bio: string;
  /** Tailwind gradient classes for the monogram tile (replace with a photo later). */
  tone: string;
};

export const team: TeamMember[] = [
  {
    name: "Umesh Yadav",
    initials: "UY",
    role: "Founder & CEO",
    expertise: "Full-Stack Web & App Development",
    bio: "Leads product and engineering — builds the platforms CloudTecHosting runs on and sets technical direction across every client project.",
    tone: "from-sky to-azure",
  },
  {
    name: "Parmod",
    initials: "PR",
    role: "Linux Server Administrator",
    expertise: "DevOps & Infrastructure",
    bio: "Owns server provisioning, hardening and uptime — the person behind the 99.9% number.",
    tone: "from-signal to-deep",
  },
  {
    name: "Vivek",
    initials: "VK",
    role: "WordPress & PHP Developer",
    expertise: "CMS & Backend Development",
    bio: "Builds and maintains custom WordPress themes, plugins and PHP applications for clients across industries.",
    tone: "from-azure to-ink",
  },
  {
    name: "Deepak",
    initials: "DP",
    role: "Motion Graphic Designer",
    expertise: "Visual & Motion Design",
    bio: "Shapes the visual identity of every project — from brand assets to the motion language you see across this site.",
    tone: "from-sky to-deep",
  },
  {
    name: "Anjli",
    initials: "AJ",
    role: "Digital Marketing & SEO",
    expertise: "Growth & Search Visibility",
    bio: "Runs SEO, campaigns and lead generation strategy so client platforms don't just run well — they get found.",
    tone: "from-signal to-azure",
  },
];
