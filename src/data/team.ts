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
    role: "Founder",
    expertise: "Server Administration & Network Engineering",
    bio: "Founded the company and leads its infrastructure: the server administration and network engineering behind our hosting, VPS and dedicated server services.",
    tone: "from-sky to-azure",
  },
  {
    name: "Himanshu Maurya",
    initials: "HM",
    role: "CEO",
    expertise: "Full-Stack Development",
    bio: "Leads the company and builds our web platforms, hosting dashboards and cloud tooling with React, Node.js, Docker and Nginx.",
    tone: "from-azure to-deep",
  },
  {
    name: "Parmod Upadhyay",
    initials: "PU",
    role: "Linux Admin & DevOps Engineer",
    expertise: "Infrastructure & Automation",
    bio: "Manages Linux hosting environments and automates deployments: virtualized clusters on Proxmox and CloudStack, CI/CD pipelines, Docker, Kubernetes and Ansible. The person behind our uptime.",
    tone: "from-signal to-deep",
  },
  {
    name: "Vivek Kumar",
    initials: "VK",
    role: "Java & WordPress Developer",
    expertise: "Backend & CMS Development",
    bio: "Builds secure REST APIs and backend services in Java and Spring Boot, and develops custom WordPress themes, plugins and PHP applications for clients.",
    tone: "from-azure to-ink",
  },
  {
    name: "Deepak Singh",
    initials: "DS",
    role: "Motion Graphic Designer",
    expertise: "Visual, Motion & UI/UX Design",
    bio: "Shapes our visual identity with motion graphics, brand creatives and UI/UX design in After Effects, Premiere Pro, Photoshop, Illustrator, Figma and Cinema 4D.",
    tone: "from-sky to-deep",
  },
  {
    name: "Anjli",
    initials: "AJ",
    role: "Digital Marketing & SEO",
    expertise: "Growth & Search Visibility",
    bio: "Runs SEO, campaigns and lead generation strategy so client platforms don't just run well, they get found.",
    tone: "from-signal to-azure",
  },
  {
    name: "Ishika",
    initials: "IK",
    role: "Digital Marketing & SEO",
    expertise: "Content & Lead Generation",
    bio: "Plans and runs SEO and digital campaigns that turn the platforms we build into a steady stream of leads.",
    tone: "from-sky to-azure",
  },
];
