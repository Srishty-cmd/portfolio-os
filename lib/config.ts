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
    items: [
      "HTML5",
      "CSS3",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Responsive Web Design",
      "React Native",
      "Flutter",
    ],
  },
  {
    group: "BACKEND",
    tag: "API",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Apache Kafka",
      "Systems Design",
    ],
  },
  { group: "DATABASES", tag: "DB", items: ["MongoDB", "MySQL", "Redis"] },
  {
    group: "TOOLS",
    tag: "OPS",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Command Prompt",
      "Postman",
      "Thunder Client",
      "Jira",
      "Figma",
      "Canva",
    ],
  },
  {
    group: "CLOUD & DEVOPS",
    tag: "CLOUD",
    items: ["AWS", "DevOps", "Docker", "Kubernetes"],
  },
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

/** Featured = the code projects shown as cards. Everything else lives in the GitHub wall. Optional `image`: put a screenshot in public/projects/ and set e.g. "/projects/meetsphere.png". */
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
    repo: "meet-sphere",
    title: "MeetSphere",
    image: "/projects/meetsphere-logo.jpg",
    blurb:
      "Event and team collaboration platform with AI event prep, live group chat and video meetings.",
    stack: ["React", "Node.js", "MongoDB", "Socket.IO"],
    line: "Events · AI prep · chat · video",
    caseStudy: {
      tagline:
        "A platform for organizing events and collaborating in team spaces.",
      features: [
        "User accounts with JWT authentication and hashed passwords",
        "Event creation, event list and event detail pages",
        "Personal dashboard with event management and participant tracking",
        "Interest groups with real-time group messaging (Socket.IO)",
        "AI event preparation blueprints and an @ai assistant in group chat (Gemini)",
        "Video meetings through a Jitsi integration; file uploads via Multer",
      ],
      architecture: [
        "React (React Router, Axios) single-page frontend with responsive CSS",
        "Express REST API organised into routes → controllers → models, with auth middleware",
        "MongoDB via Mongoose — models: User, Event, EventPrep, Group, Message",
        "Gemini API called from the backend only, so the key never reaches the browser",
        "Socket.IO server + client for live chat",
      ],
      contribution: [
        "Implemented event creation, dashboard management and participant tracking",
        "Developed the REST APIs that handle event data",
        "Designed the responsive UI for a better user experience",
      ],
      source:
        "Source: repository code and résumé. Features listed are those present in the codebase.",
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

export const EDUCATION: { school: string; degree: string; period: string; score?: string }[] = [
  {
    school: "Netaji Subhas University",
    degree: "Bachelor of Computer Applications (BCA)",
    period: "Jul 2024 – Jun 2027",
    score: "Aggregate 85.9% (Sem 1–4)",
  },
  {
    school: "The Graduate School College for Women, Jamshedpur",
    degree: "Intermediate — Commerce",
    period: "Mar 2024",
    score: "Percentage 84.4%",
  },
  {
    school: "Govind Vidyalaya Tamulia",
    degree: "Matriculation",
    period: "Mar 2022",
    score: "Percentage 87.4%",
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
  image: "/projects/frameloop-logo.jpg",
  status: "IN PROGRESS",
  summary:
    "Circular eyewear marketplace for India: buy, sell, exchange and donate pre-owned spectacles. Academic project.",
  stack: ["Next.js", "Express", "TypeScript", "Supabase"],
  line: "Foundation built · marketplace features next",
  caseStudy: {
    tagline:
      "Circular eyewear marketplace for India: buy, sell, exchange and donate pre-owned spectacles. Academic project with synthetic prescriptions and simulated payments.",
    features: [
      "Accounts with login, sessions and three roles: guest, customer and admin",
      "Admin accounts created only through a provisioning script, with an audit log",
      "Customer app and admin panel with protected routes",
      "Secured API: rate limiting, CORS allow-list, validation and health checks",
    ],
    architecture: [
      "npm-workspaces monorepo: backend, customer app, admin app and tests",
      "Express 5, TypeScript, Prisma and Zod, with Supabase for Postgres, Auth and storage",
      "Next.js 16 customer app and a React + Vite admin panel",
    ],
    next: [
      "Listings, prescription matching, simulated checkout and the Digital Eyewear Passport",
    ],
    contribution: [
      "Implemented role-based accounts, login and sessions with protected routes",
      "Developed the secured Express API and the customer and admin apps",
      "Designed the monorepo structure and wrote the planning docs",
    ],
    source:
      "Source: repository README and docs. Marketplace and AI features are planned, not built yet.",
  } satisfies CaseStudy,
};

export const FLAGSHIP = {
  name: "iSkoolMate",
  image: "/projects/iskoolmate-logo.jpg",
  url: "https://www.iskoolmate.com/",
  tags: ["ERP", "School Management", "Web App"],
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
