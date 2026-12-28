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
  { value: "05", label: "Projects shipped" },
  { value: "2021", label: "Started coding" },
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
  logo?: string;
};

export const WORK: WorkEntry[] = [
  {
    role: "Bachelor of Science in Information Technology (BSIT)",
    company: "Cavite State University – Silang Campus",
    period: "2023 to 2027",
    bullets: [],
    tags: [],
    logo: "/universities/cvsu-logo.png",
  },
  {
    role: "Senior High School - Information and Communications Technology (ICT)",
    company: "Philippine Christian University – Dasmariñas",
    period: "2021 to 2023",
    bullets: [],
    tags: [],
    logo: "/universities/pcu-logo.png",
  },
];

export type StackItem = {
  name: string;
  icon: string; // Simple Icons slug or custom icon identifier
  color: string; // Brand color for the icon
};

export const STACK: { category: string; items: StackItem[] }[] = [
  { 
    category: "Programming Languages", 
    items: [
      { name: "PHP", icon: "php", color: "#777BB4" },
      { name: "JavaScript", icon: "javascript", color: "#F7DF1E" },
      { name: "Python", icon: "python", color: "#3776AB" },
      { name: "Dart", icon: "dart", color: "#0175C2" },
      { name: "Java", icon: "openjdk", color: "#437291" },
      { name: "C#", icon: "csharp", color: "#239120" },
      { name: "C++", icon: "cplusplus", color: "#00599C" },
    ] 
  },
  { 
    category: "Frontend", 
    items: [
      { name: "HTML5", icon: "html5", color: "#E34F26" },
      { name: "CSS3", icon: "css3", color: "#1572B6" },
      { name: "JavaScript", icon: "javascript", color: "#F7DF1E" },
      { name: "Next.js", icon: "nextdotjs", color: "#000000" },
      { name: "TypeScript", icon: "typescript", color: "#3178C6" },
    ] 
  },
  { 
    category: "Frameworks", 
    items: [
      { name: "Laravel", icon: "laravel", color: "#FF2D20" },
      { name: "CodeIgniter", icon: "codeigniter", color: "#EF4223" },
      { name: "Bootstrap", icon: "bootstrap", color: "#7952B3" },
      { name: "Tailwind CSS", icon: "tailwindcss", color: "#06B6D4" },
    ] 
  },
  { 
    category: "Database", 
    items: [
      { name: "MySQL", icon: "mysql", color: "#4479A1" },
      { name: "SQLite", icon: "sqlite", color: "#003B57" },
    ] 
  },
  { 
    category: "Development Tools", 
    items: [
      { name: "VS Code", icon: "vscode", color: "#007ACC" },
      { name: "XAMPP", icon: "xampp", color: "#FB7A24" },
      { name: "Git", icon: "git", color: "#F05032" },
      { name: "Figma", icon: "figma", color: "#F24E1E" },
    ] 
  },
  { 
    category: "AI-Assisted Programming Tools", 
    items: [
      { name: "Claude", icon: "anthropic", color: "#D97757" },
      { name: "Cursor", icon: "cursor", color: "#000000" },
      { name: "Antigravity", icon: "antigravity", color: "#6366F1" },
    ] 
  },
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
  href?: string;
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
    href: "https://cvsucrest.com/",
    images: [
      "/projects/crest-1.png",
      "/projects/crest-2.png",
      "/projects/crest-3.png",
      "/projects/crest-4.png",
      "/projects/crest-5.png",
      "/projects/crest-6.png"
    ],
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
      "Student progress viewing",
      "Student/Masterlist/Section management",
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
    href: "https://kixclicks.vercel.app/",
    images: [
      "/projects/kixclicks-1.png",
      "/projects/kixclicks-2.png",
      "/projects/kixclicks-3.png",
      "/projects/kixclicks-4.png"
    ],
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
  {
    slug: "cvsu-unifit",
    kind: "personal",
    title: "CvSU Unifit",
    summary: "Uniform Ordering and Inventory Management System",
    tag: "Web app",
    images: [
      "/projects/unifit-1.png",
      "/projects/unifit-2.png",
      "/projects/unifit-3.png",
      "/projects/unifit-4.png",
      "/projects/unifit-5.png"
    ],
    details: [
      "An ordering and inventory management system for the uniforms of Cavite State University – Silang Campus, streamlining the uniform procurement process for students and staff.",
    ],
    features: [
      "Uniform ordering system",
      "Inventory management",
      "Order tracking",
      "Stock level monitoring",
      "User account management",
    ],
    techStack: [
      { category: "Frontend", items: ["HTML", "CSS", "JavaScript"] },
      { category: "Backend", items: ["PHP", "MySQL"] },
    ],
  },
  {
    slug: "pst-express",
    kind: "personal",
    title: "PST Express",
    summary: "POS and Inventory Management System for Pastil sa Tabi Eatery",
    tag: "Web app",
    images: [
      "/projects/pst-1.png",
      "/projects/pst-2.png",
      "/projects/pst-3.png",
      "/projects/pst-4.png",
      "/projects/pst-5.png"
    ],
    details: [
      "A Point-of-Sale and inventory management system designed for Pastil sa Tabi eatery, managing sales transactions, menu items, and stock levels efficiently.",
    ],
    features: [
      "Point-of-sale operations",
      "Inventory management",
      "Sales tracking and reporting",
      "Menu item management",
      "Transaction history",
    ],
    techStack: [
      { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "Bootstrap"] },
      { category: "Backend", items: ["PHP", "MySQL"] },
    ],
  },
  {
    slug: "driftwood-coffee",
    kind: "personal",
    title: "Driftwood Coffee Shop",
    summary: "Modern Coffee Shop Website with Menu and Ordering System",
    tag: "Website",
    images: [
      "/projects/coffee-1.png",
      "/projects/coffee-2.png",
      "/projects/coffee-3.png",
      "/projects/coffee-4.png",
      "/projects/coffee-5.png",
      "/projects/coffee-6.png"
    ],
    details: [
      "A modern, responsive website for Driftwood Coffee Shop featuring an interactive menu, online ordering system, and information about the coffee shop's story and offerings.",
    ],
    features: [
      "Interactive menu display",
      "Online ordering system",
      "About and location pages",
      "Contact form",
      "Responsive design",
    ],
    techStack: [
      { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "Bootstrap"] },
      { category: "Backend", items: ["PHP", "MySQL"] },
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
  date: string;
  description: string;
  file: string;
  thumbnail: string;
};

export const CERTIFICATES: Certificate[] = [
  { 
    title: "Introduction to Cybersecurity", 
    by: "Cisco Networking Academy", 
    note: "Course completion",
    date: "9 January 2026",
    description: "Completed comprehensive cybersecurity fundamentals course covering network security, cryptography, and security best practices.",
    file: "/certificates/cisco-cybersecurity.pdf",
    thumbnail: "/certificates/cisco-cybersecurity.pdf"
  },
  { 
    title: "Prompt Engineering Fundamentals", 
    by: "Owlvantage Solutions, Smart LEARN", 
    note: "Certificate of participation",
    date: "1 March 2026",
    description: "Learned advanced techniques for crafting effective prompts and optimizing AI-powered workflows.",
    file: "/certificates/prompt-engineering.pdf",
    thumbnail: "/certificates/prompt-engineering.pdf"
  },
  { 
    title: "Low-Code Automation and Analytics", 
    by: "Owlvantage Solutions, Smart LEARN", 
    note: "Certificate of participation",
    date: "1 March 2026",
    description: "Gained skills in building automated workflows and data analytics solutions using low-code platforms.",
    file: "/certificates/low-code-automation.pdf",
    thumbnail: "/certificates/low-code-automation.pdf"
  },
];

export const ABOUT_PHOTOS: string[] = ["/photo.png"];
