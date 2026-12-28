// All site content lives here.

export const NAME = "Alexander Alconcel";
export const ROLE = "Full Stack Developer";
export const LOCATION = "General Trias, Cavite";
export const TIMEZONE = "GMT+8";
export const EMAIL = "alexanderalconcel5@gmail.com";

export const GITHUB_USERNAME = "AlexAlconcel";
export const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;

export const HEADLINE = {
  lead: "Building thoughtful and impactful web, mobile, and desktop",
  emphasis: "applications.",
};

export const INTRO =
  "An aspiring Full-Stack Developer and BSIT student who enjoys building functional, user-friendly and practical web applications.";

export const NICHE = {
  primary: "Web development",
  secondary: ["Full-stack applications"],
};

export const METRICS = [
  { value: "02", label: "Projects shipped" },
  { value: "2023", label: "Started coding" },
  { value: "BSIT", label: "Current study" },
];

export const ABOUT_INTRO = [
  "I'm an Information Technology student and aspiring Full-Stack Developer from the Philippines with a passion for building web applications and practical digital solutions.",
  "I enjoy transforming ideas into functional systems, exploring new technologies, and continuously improving my development skills.",
  "Through academic projects and independent development, I've gained experience in frontend development, backend programming, database management, and system design.",
];

export type WorkEntry = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  tags: string[];
};

export const WORK: WorkEntry[] = [
  {
    role: "Information Technology Student",
    company: "Cavite State University – Silang Campus",
    period: "2023 to 2027",
    bullets: [
      "Studying web and system development, database management and interface design",
      "Building academic projects with real-world applications",
    ],
    tags: ["Next.js", "Laravel", "PHP", "MySQL", "Tailwind CSS"],
  },
];

export const STACK: { category: string; items: string[] }[] = [
  { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Responsive web design", "Next.js", "TypeScript"] },
  { category: "Backend", items: ["PHP", "Laravel", "Node.js", "MySQL", "Database design"] },
  { category: "Tools", items: ["Git", "GitHub", "VS Code", "XAMPP", "Vercel"] },
];

export type LinkItem = { label: string; href: string; detail?: string; icon: IconName };

export type IconName =
  | "instagram" | "facebook" | "linkedin" | "github" | "mail";

export const SOCIAL_LINKS: LinkItem[] = [
  { label: "Facebook", href: "https://www.facebook.com/Poisede/", icon: "facebook", detail: "@Poisede" },
  { label: "Instagram", href: "https://www.instagram.com/_pslxndr/", icon: "instagram", detail: "@_pslxndr" },
];

export const WORK_LINKS: LinkItem[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/alexander-alconcel-a1016a3b4/", icon: "linkedin" },
  { label: "GitHub", href: GITHUB_URL, icon: "github", detail: `@${GITHUB_USERNAME}` },
  { label: "Email", href: `mailto:${EMAIL}`, icon: "mail", detail: EMAIL },
];

export type ProjectKind = "client" | "personal";

export type Project = {
  slug: string;
  kind: ProjectKind;
  title: string;
  summary: string;
  tag?: string;
  images?: string[];
  details?: string[];
  features?: string[];
  techStack?: { category: string; items: string[] }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "crest",
    kind: "personal",
    title: "CREST",
    summary: "Web-based Property Management System and Point-of-Sale Simulation System",
    tag: "Web app",
    details: [
      "A PMS and POS simulation for Cavite State University – Silang Campus DTHM, where students and professors practice hotel property management and restaurant point-of-sale operations.",
    ],
    features: [
      "Room reservations",
      "Check-in and check-out",
      "Point-of-sale operations",
      "Meal ordering",
      "Transaction management",
      "Reports and analytics",
      "Role-based access control",
    ],
    techStack: [
      { category: "Frontend", items: ["Tailwind CSS", "JavaScript", "HTML and CSS"] },
      { category: "Backend", items: ["Laravel", "PHP", "MySQL"] },
    ],
  },
  {
    slug: "kixclicks",
    kind: "personal",
    title: "KixClicks",
    summary: "Korean-Inspired Photobooth Web Application",
    tag: "Web app",
    details: [
      "A photobooth with Korean-inspired four-cut layouts and a retro, vintage look. Capture photos, customize your strip, then download or print it.",
    ],
    features: [
      "Four-cut layouts",
      "Camera integration",
      "Photo customization",
      "Downloadable photo strips",
      "Responsive interface",
    ],
    techStack: [
      { category: "Frontend", items: ["Next.js", "TypeScript", "Tailwind CSS", "JavaScript"] },
    ],
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export type Certificate = {
  title: string;
  by: string;
  note: string;
  file: string;
};

export const CERTIFICATES: Certificate[] = [
  { 
    title: "Introduction to Cybersecurity", 
    by: "Cisco Networking Academy", 
    note: "Course completion, 9 January 2026", 
    file: "/certificates/cisco-cybersecurity.pdf" 
  },
  { 
    title: "Prompt Engineering Fundamentals", 
    by: "Owlvantage Solutions, Smart LEARN", 
    note: "Certificate of participation, 1 March 2026", 
    file: "/certificates/prompt-engineering.pdf" 
  },
  { 
    title: "Low-Code Automation and Analytics", 
    by: "Owlvantage Solutions, Smart LEARN", 
    note: "Certificate of participation, 1 March 2026", 
    file: "/certificates/low-code-automation.pdf" 
  },
];

export const ABOUT_PHOTOS: string[] = ["/photo.png"];
