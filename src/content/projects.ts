export type Project = {
  name: string;
  /** One line for the card. Condensed from Pathma's own Upwork write-up. */
  description: string;
  /** What he actually did — the line recruiters look for. */
  role?: string;
  meta: string;
  tags: readonly string[];
  /** Public GitHub repo. Renders the ↗ and makes the card clickable. */
  repo?: string;
  /** Live site or store listing, when there is one. */
  href?: string;
  /**
   * Path under /public, e.g. "/projects/fitcheck.png".
   * Drop the file into public/projects/ first — see the README there.
   * Omitted means the card renders text-only; it never shows a placeholder.
   */
  image?: string;
};

/**
 * Featured work — the four projects on Pathma's Upwork portfolio, all with
 * public repos. Copy is condensed from his own Upwork descriptions; do not
 * embellish it.
 */
export const projects: readonly Project[] = [
  {
    name: "CulturaLearn",
    image: "/projects/culturalearn.png",
    description:
      "English and cross-cultural communication skills for Sri Lankan learners, with the tools their teachers need to guide it. One React Native + Expo codebase serving two role-based experiences across 20+ screens — AI conversation practice, gamified quizzes and cultural missions for learners; lesson planning, progress tracking and class analytics for teachers.",
    role: "Full-stack product engineer — mobile architecture, UI system and data model",
    meta: "2024 · iOS & Android",
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Redux Toolkit",
      "Software architecture",
    ],
    repo: "https://github.com/pathmakantha/CulturalLearn-Mobile",
  },
  {
    name: "FitCheck",
    image: "/projects/fitcheck.png",
    description:
      "A Chrome extension that scores your CV against the job post you're looking at — entirely on-device, in about 3ms, with no upload and no server. Deterministic scoring that weights requirements above nice-to-haves, plus dependency-free PDF/DOCX parsing that resolves subset-font CMaps where naive parsers return unreadable glyphs. 40+ automated tests.",
    role: "Solo build — product design, Chrome MV3 engineering, matching algorithm",
    meta: "2026 · Chrome extension",
    tags: [
      "Chrome MV3",
      "JavaScript",
      "On-device AI",
      "Front-end",
      "Software architecture",
    ],
    repo: "https://github.com/pathmakantha/FitCheck",
  },
  {
    name: "AutoCare",
    image: "/projects/autocare.png",
    description:
      "Fleet and vehicle maintenance tracking for owners and small fleets. Tracks odometer readings and licence, insurance, emission and service expiry dates, deriving HEALTHY / DUE SOON / URGENT badges and reminders, with a maintenance history log and cost analytics. Expo client over an Express + PostgreSQL (Prisma) REST API with JWT and Firebase Admin auth.",
    role: "Full-stack developer",
    meta: "2025 · Mobile + API",
    tags: ["React Native", "TypeScript", "Express", "PostgreSQL", "Prisma"],
    repo: "https://github.com/pathmakantha/autocare-workspace",
  },
  {
    name: "Gogo",
    image: "/projects/gogo.png",
    description:
      "A React Native trip planner that builds a Sri Lanka itinerary around the traveller's budget — budget-driven setup with a live slider, a discover feed, and a full auth flow with OTP verification. Firebase Authentication, Redux Toolkit, and i18next with English localised and five more languages scaffolded. Built on React Native's New Architecture.",
    role: "Mobile app developer",
    meta: "2024 · iOS & Android",
    tags: [
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "Firebase",
      "NativeWind",
    ],
    repo: "https://github.com/pathmakantha/gogo-mobile",
  },
];

/**
 * Earlier work and university projects. Shown as a compact list — they matter
 * for range, but they shouldn't compete with the four above.
 */
export const earlier: readonly Project[] = [
  {
    name: "ALT OS launch tooling",
    description:
      "Master's thesis: a Python utility that launches and manages electronic functional equipment on a Raspberry Pi 4 running ALT Linux. Graded Excellent.",
    meta: "2022",
    tags: ["Python", "Linux", "Raspberry Pi", "Arduino"],
    repo: "https://github.com/pathmakantha/1148-ALT-Linux-Raspberry-PI-4",
  },
  {
    name: "ID tampering detection",
    description:
      "A machine-learning pipeline for spotting forged and altered identity documents from scanned images.",
    meta: "2019",
    tags: ["Python", "Machine learning", "Image processing"],
    repo: "https://github.com/pathmakantha/ID-Card-Tampering",
  },
  {
    name: "EazyGo",
    description:
      "Sri Lankan vehicle and car rental app: browsing, booking flow, operator-side management.",
    meta: "Mobile",
    tags: ["React Native", "JavaScript", "REST APIs"],
  },
  {
    name: "IP-stack video surveillance",
    description:
      "Designed and implemented a networked video-recording solution for premises monitoring over an IP stack.",
    meta: "2021",
    tags: ["Networking", "Systems design"],
  },
];
