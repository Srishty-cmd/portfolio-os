/** Single source of truth for every link / fact on the site. Edit here only. */
export const PROFILE = {
  name: "SRISHTY",
  handle: "Srishty-cmd",
  role: "Full Stack (MERN) Developer",
  edu: "BCA '27",
  tagline: "Developing digital ideas",
  location: "India",
  github: "https://github.com/Srishty-cmd",
  linkedin: "https://www.linkedin.com/in/srishty-3b6390324/",
  // Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local — kept out of the repo on purpose.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
} as const;

export const NAV = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "skills", label: "SKILLS" },
  { id: "projects", label: "PROJECTS" },
  { id: "contact", label: "CONTACT" },
] as const;

export const SKILLS: { group: string; tag: string; items: string[] }[] = [
  { group: "FRONTEND", tag: "UI", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML / CSS"] },
  { group: "BACKEND", tag: "API", items: ["Node.js", "Express", "REST APIs", "Auth / JWT"] },
  { group: "DATA", tag: "DB", items: ["MongoDB", "Mongoose"] },
  { group: "CORE CS", tag: "CS", items: ["C", "C++", "DSA", "Git / GitHub"] },
  { group: "MOBILE", tag: "APP", items: ["React Native", "Expo"] },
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
