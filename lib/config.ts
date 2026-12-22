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
  // Put your résumé at public/resume.pdf and set NEXT_PUBLIC_RESUME_URL=/resume.pdf to enable the button.
  resume: process.env.NEXT_PUBLIC_RESUME_URL ?? "",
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
  { group: "FRONTEND", tag: "UI", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML / CSS"] },
  { group: "BACKEND", tag: "API", items: ["Node.js", "Express", "REST APIs", "Auth / JWT"] },
  { group: "DATA", tag: "DB", items: ["MongoDB", "Mongoose"] },
  { group: "CORE CS", tag: "CS", items: ["C", "C++", "DSA", "Git / GitHub"] },
  { group: "MOBILE", tag: "APP", items: ["React Native", "Expo"] },
  { group: "TOOLS & CLOUD", tag: "OPS", items: ["Thunder Client", "DevOps", "AWS"] },
];

/** Curated cards. Live stats (language, stars, last push) merge in from the GitHub API by repo name. */
export const FEATURED: { repo: string; title: string; blurb: string; stack: string[] }[] = [
  {
    repo: "meetcircle",
    title: "MeetCircle",
    blurb: "Full-stack app with a React frontend and a Node.js backend.",
    stack: ["React", "Node.js"],
  },
  {
    repo: "Mockmate",
    title: "MockMate.AI",
    blurb: "AI-flavoured mock-practice web app.",
    stack: ["JavaScript", "AI"],
  },
  {
    repo: "RetailOne",
    title: "RetailOne",
    blurb: "Retail / commerce application built in TypeScript.",
    stack: ["TypeScript"],
  },
  {
    repo: "mealnest",
    title: "MealNest",
    blurb: "Meal-focused web application.",
    stack: ["JavaScript"],
  },
  {
    repo: "Social-Feed",
    title: "Social Feed",
    blurb: "Social feed interface with posts and interactions.",
    stack: ["JavaScript"],
  },
  {
    repo: "Astratech_AI",
    title: "AstraTech AI",
    blurb: "Next.js 15 (App Router) + TypeScript site for a developer community and academy.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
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
    points: [],
    current: true,
  },
  {
    org: "Infotact Solutions",
    title: "Web Development Intern",
    start: "Apr 2026",
    end: "Jul 2026",
    place: "",
    points: ["Gained hands-on experience with Git, project workflows, and real-world development practices."],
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
  { school: "Netaji Subhas University", degree: "Bachelor of Computer Applications (BCA)", period: "Jul 2024 – Jun 2027" },
  { school: "The Graduate School College for Women, Jamshedpur", degree: "Intermediate — Commerce", period: "Mar 2024" },
  { school: "Govind Vidyalaya Tamulia", degree: "Matriculation", period: "Mar 2022" },
];

export const LANGUAGES = [
  { name: "English", level: "Full Professional" },
  { name: "Hindi", level: "Professional Working" },
];

/** Certifications: none listed on LinkedIn → section intentionally omitted until added. */
export const CERTIFICATIONS: { name: string; issuer: string; year: string }[] = [];
