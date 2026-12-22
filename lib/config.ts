/** Single source of truth for every link / fact on the site. Edit here only. */
export const PROFILE = {
  name: "SRISHTY",
  handle: "Srishty-cmd",
  role: "Full Stack Developer",
  edu: "BCA '27",
  tagline: "Developing digital ideas",
  location: "Jamshedpur, Jharkhand, India",
  summary:
    "Hands-on experience with MERN stack development and production-level applications. Focused on building scalable web solutions, understanding system architecture, developing backend workflows, and taking applications from concept to deployment.",
  github: "https://github.com/Srishty-cmd",
  linkedin: "https://www.linkedin.com/in/srishty-3b6390324/",
  // Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local — kept out of the repo on purpose.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  // Résumé lives at public/resume.pdf (replace the file to update it).
  resume: process.env.NEXT_PUBLIC_RESUME_URL ?? "/resume.pdf",
  // Profile photo (themed edit lives at public/me.jpg); override with NEXT_PUBLIC_PHOTO_URL, or set it empty to hide.
  photo: process.env.NEXT_PUBLIC_PHOTO_URL ?? "/me.jpg",
} as const;

export const NAV = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "skills", label: "SKILLS" },
  { id: "projects", label: "PROJECTS" },
  { id: "community", label: "COMMUNITY" },
  { id: "education", label: "EDUCATION" },
  { id: "contact", label: "CONTACT" },
] as const;

export const SKILLS: { group: string; tag: string; items: string[] }[] = [
  {
    group: "LANGUAGES",
    tag: "LANG",
    items: ["C", "C++", "Java", "JavaScript", "SQL", "TypeScript"],
  },
  {
    group: "FRONTEND & MOBILE",
    tag: "UI",
    items: ["HTML5", "CSS3", "React.js", "Next.js", "Tailwind CSS", "Responsive Web Design", "React Native", "Flutter"],
  },
  {
    group: "BACKEND",
    tag: "API",
    items: ["Node.js", "Express.js", "REST APIs", "Apache Kafka", "Systems Design"],
  },
  { group: "DATABASES", tag: "DB", items: ["MongoDB", "MySQL", "Redis"] },
  {
    group: "TOOLS",
    tag: "OPS",
    items: ["Git", "GitHub", "VS Code", "Command Prompt", "Postman", "Thunder Client", "Jira", "Figma", "Canva"],
  },
  { group: "CLOUD & DEVOPS", tag: "CLOUD", items: ["AWS", "DevOps", "Docker", "Kubernetes"] },
];

/** Curated cards. Live stats (language, stars, last push) merge in from the GitHub API by repo name. */
export type CaseStudy = {
  tagline: string;
  features: string[];
  architecture: string[];
  contribution: string[];
  /** Planned work, shown separately so nothing planned reads as built. */
  next?: string[];
  /** Footer line; defaults to the repository-based wording. */
  source?: string;
};

/** Featured = the code projects shown as cards. Everything else lives in the GitHub wall. Optional `image`: put a screenshot in public/projects/ and set e.g. "/projects/meetcircle.png". */
export const FEATURED: {
  repo: string;
  title: string;
  blurb: string;
  stack: string[];
  image?: string;
  line?: string;
  caseStudy?: CaseStudy;
}[] = [
  {
    repo: "meetcircle",
    image: "/projects/meetcircle.jpg",
    title: "MeetCircle",
    blurb:
      "Event platform to discover and organize meetups, with live group chat and video meetings.",
    stack: ["React", "Node.js", "MongoDB", "Socket.IO"],
    line: "Auth · events · dashboard · chat · video",
    caseStudy: {
      tagline:
        "A platform for discovering and organizing meetups, sports and local events.",
      features: [
        "User accounts with JWT authentication and hashed passwords",
        "Event creation, event list and event detail pages",
        "Personal dashboard with event management and participant tracking",
        "Interest groups with real-time group messaging (Socket.IO)",
        "Event preparation module for planning an event before it happens",
        "Video meetings through a Jitsi integration; file uploads via Multer",
      ],
      architecture: [
        "React (React Router, Axios) single-page frontend with responsive CSS",
        "Express REST API organised into routes → controllers → models, with auth middleware",
        "MongoDB via Mongoose — models: User, Event, EventPrep, Group, Message",
        "Socket.IO server + client for live chat",
      ],
      contribution: [
        "Implemented event creation, dashboard management and participant tracking",
        "Developed the REST APIs that handle event data",
        "Designed the responsive UI for a better user experience",
      ],
    },
  },
];

/* ───────── LinkedIn-sourced content (source: Profile.pdf, Dec 2026) ─────────
   Only facts present on the profile. No invented bullets. */

export type Role = {
  org: string;
  title: string;
  start: string;
  end: string; // "Present" for current
  place: string;
  points: string[];
  current?: boolean;
};

/** Professional experience — newest first */
export const EXPERIENCE: Role[] = [
  {
    org: "Techcoder Software (OPC) Pvt. Ltd.",
    title: "Full Stack Engineer",
    start: "Sep 2026",
    end: "Present",
    place: "Jamshedpur, Jharkhand, India",
    points: [
      "Working on iSkoolMate — an ERP-based school management system, currently in development and soon to go live in production.",
    ],
    current: true,
  },
  {
    org: "Infotact Solutions",
    title: "Web Development Intern",
    start: "Apr 2026",
    end: "Jul 2026",
    place: "",
    points: [
      "Developed responsive applications using React.js and Node.js.",
      "Worked on frontend UI, backend APIs, debugging and database integration.",
      "Gained hands-on experience with Git, project workflows, and real-world development practices.",
    ],
  },
];

/** Leadership & community — shown as its own section */
export const LEADERSHIP: Role[] = [
  {
    org: "CBNCC",
    title: "President",
    start: "Nov 2025",
    end: "Aug 2026",
    place: "Jamshedpur, Jharkhand, India",
    points: [
      "Led the club's strategic vision, oversaw all activities, and guided the team in organizing hackathons, initiatives, and collaborations to build an innovative, tech-driven community.",
    ],
  },
  {
    org: "CBNCC",
    title: "Tech Club Secretary",
    start: "Jun 2025",
    end: "Nov 2025",
    place: "Jamshedpur, Jharkhand, India",
    points: [
      "Led the Tech Club in organizing technical workshops, seminars, and coding events.",
      "Promoted student collaboration in tech learning and hands-on development.",
      "Bridged communication between students and faculty for tech initiatives.",
    ],
  },
  {
    org: "Google",
    title: "Google Student Ambassador",
    start: "Sep 2025",
    end: "Feb 2026",
    place: "",
    points: [
      "Represented Google on campus by organizing workshops, tech events, and outreach programs, empowering students with digital tools and building a community of future leaders.",
    ],
  },
  {
    org: "Rotaract",
    title: "Co-Literacy Chairperson",
    start: "Apr 2025",
    end: "Mar 2026",
    place: "Jamshedpur, Jharkhand, India",
    points: [
      "Planned and executed literacy drives and awareness campaigns.",
      "Coordinated events promoting communication, education and social impact among students.",
      "Worked with team members to foster a culture of learning and leadership.",
    ],
  },
];

export const EDUCATION: { school: string; degree: string; period: string }[] = [
  {
    school: "Netaji Subhas University",
    degree: "Bachelor of Computer Applications (BCA)",
    period: "Jul 2024 – Jun 2027",
  },
  {
    school: "The Graduate School College for Women, Jamshedpur",
    degree: "Intermediate — Commerce",
    period: "Mar 2024",
  },
  {
    school: "Govind Vidyalaya Tamulia",
    degree: "Matriculation",
    period: "Mar 2022",
  },
];

export const LANGUAGES = [
  { name: "English", level: "Full Professional" },
  { name: "Hindi", level: "Professional Working" },
];

/** Certifications: none listed on LinkedIn → section intentionally omitted until added. */
export const CERTIFICATIONS: { name: string; issuer: string; year: string }[] =
  [];

/** From résumé (Srishty_Resume.pdf) */
export const ACHIEVEMENTS = [
  "Runners-up at college internal SIH Hackathon",
  "Participated in Hack Horizon 2.0 Hackathon",
];
export const INTERESTS = [
  "Backend Engineering",
  "Full-Stack Development",
  "Cloud Computing",
  "Software Architecture",
];

/** Flagship work project — no public repo, so it is described here instead of linked. */
export const IN_PROGRESS = {
  name: "Frameloop",
  repo: "FrameLoop",
  status: "IN PROGRESS",
  summary:
    "Circular eyewear marketplace for India: buy, sell, exchange and donate pre-owned spectacles. Academic project.",
  stack: ["Next.js", "Express", "TypeScript", "Supabase"],
  line: "Foundation built · marketplace features next",
  caseStudy: {
    tagline:
      "AI-powered circular eyewear marketplace for India: buy, sell, exchange and donate pre-owned spectacles, sunglasses and frames. Academic project using synthetic prescriptions and simulated payments.",
    features: [
      "Accounts: register, log in, log out, refresh and session handling through Supabase Auth",
      "Three access levels (guest, customer, admin) with role-based authorization on protected routes",
      "Admin accounts can only be created through a provisioning script, which writes to an audit log",
      "Customer app and admin panel shells with protected routes",
      "Secure API baseline: rate limiting, CORS allow-list, request validation, central error handling, health and readiness checks",
      "Database migrations with deny-all row-level security, plus upload validation and storage policies",
    ],
    architecture: [
      "npm-workspaces monorepo: backend, customer app, admin app, end-to-end tests and docs",
      "Backend: Express 5, TypeScript, Prisma 7 and Zod validation",
      "Supabase for Postgres, Auth and file storage",
      "Customer app: Next.js 16 and Tailwind 4. Admin app: React 19, Vite and React Router",
      "Tests: Vitest for unit and integration, Playwright for browser flows",
    ],
    next: [
      "Listings with images, browse and search",
      "Prescription upload with AI-assisted reading and a manual fallback",
      "Explainable prescription matching",
      "Simulated checkout and a Digital Eyewear Passport for each pair",
      "Exchange and donation flows, and an AI listing assistant",
    ],
    contribution: [
      "Solo developer on a 21-day, nine-phase roadmap",
      "Wrote the planning docs: scope, features, architecture, database, design system and roadmap",
      "Built the Phase 1 foundation described above",
    ],
    source:
      "Source: repository README and docs. Marketplace and AI features are planned, not built yet.",
  } satisfies CaseStudy,
};

export const FLAGSHIP = {
  name: "iSkoolMate",
  type: "ERP-based school management system",
  org: "Techcoder Software (OPC) Pvt. Ltd.",
  role: "Full Stack Engineer",
  status: "IN DEVELOPMENT · WORK PROJECT",
  summary:
    "ERP system for schools, built at Techcoder Software and heading to production.",
  line: "Role: Full Stack Engineer",
  caseStudy: {
    tagline: "ERP-based school management system built at Techcoder Software.",
    features: [
      "An ERP-based system for schools",
      "In development and heading to production",
    ],
    architecture: [],
    contribution: [
      "Full Stack Engineer on the project, September 2026 to present",
    ],
    source:
      "Company project with no public repository, so technical details are not listed here.",
  } satisfies CaseStudy,
};
