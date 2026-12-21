export type Project = {
  name: string;
  /** Lead with the engineering contribution, not a product pitch. */
  description: string;
  /** What he actually did — the line recruiters look for. */
  role?: string;
  meta: string;
  kind?: string;
  tags: readonly string[];
  repo?: string;
  /** Public demo or on-page case study. */
  href?: string;
  image?: { src: string; alt: string };

  /**
   * The three fields below drive the "How it's built" section only, and exist
   * for the one project that section walks through. Everything in them must be
   * readable off the repo or the description above — this is a demonstration
   * of a real build, so an invented layer would make the whole section a lie.
   */
  architecture?: readonly { layer: string; detail: string }[];
  /** States the data model derives rather than stores, least to most urgent. */
  states?: readonly { label: string; tone: "ok" | "warn" | "urgent" }[];
  /** Individual screenshots, used where the 3-up composite will not do. */
  screens?: readonly { src: string; alt: string }[];
};

/**
 * Featured work. Verify contributions against source history and describe the
 * scope of each contribution, especially on collaborative projects.
 */
export const projects: readonly Project[] = [
  {
    name: "Nexus12 Campus",
    image: {
      src: "/projects/nexus12-campus-current.webp",
      alt: "Nexus12 Campus landing page with English and Sinhala options and links to student classes",
    },
    href: "https://nexus12campus.lk/",
    role: "Student portal and admin tooling contributor",
    description:
      "Implemented English and Sinhala landing routes and their prerendered pages for an A/L learning portal. In the admin console, moved student search and pagination to the server so filters can cover the full roster.",
    meta: "2026 · Student and admin web apps",
    kind: "Collaborative project",
    tags: ["React", "TypeScript", "Supabase", "i18n", "Server-side pagination"],
  },
  {
    name: "SP Tours",
    image: {
      src: "/projects/sp-tours-current.webp",
      alt: "SP Tours homepage with Sigiriya photography and links to tours and trip planning",
    },
    role: "Web redesign and itinerary planner contributor",
    description:
      "Implemented the redesigned home, tours, about, and destination pages for a Sri Lanka travel site. Built a quick-start form that carries trip length, interests, and group size into the itinerary planner across five supported locales.",
    meta: "2026 · Travel web app",
    kind: "Web project",
    tags: ["Next.js", "React", "TypeScript", "next-intl", "Tailwind CSS"],
    repo: "https://github.com/pathmakantha/SP-Tours",
  },
  {
    name: "RiyaLog",
    image: { src: "/projects/riyalog/dashboard.webp", alt: "RiyaLog dashboard with a demo vehicle, service reminders, and recorded expenses" },
    href: "#build",
    role: "Full-stack product engineer — mobile, API and data layer",
    description:
      "Built a vehicle-maintenance app for tracking service history, renewals, and running costs. The Expo client and Express API derive reminders from service records, mileage, and expiry dates in PostgreSQL. Guest mode keeps records on the device.",
    meta: "Mobile, web & API",
    kind: "Personal project",
    tags: ["React Native", "TypeScript", "Express", "PostgreSQL", "Prisma", "REST API", "JWT"],
    repo: "https://github.com/pathmakantha/autocare-workspace",
    architecture: [
      { layer: "Expo client", detail: "React Native · TypeScript · local persistence for guest mode" },
      { layer: "Express REST API", detail: "JWT auth · Firebase Admin for Google sign-in" },
      { layer: "PostgreSQL via Prisma", detail: "Vehicles · odometer readings · licence, insurance, emission and service expiry" },
    ],
    states: [
      { label: "HEALTHY", tone: "ok" },
      { label: "DUE SOON", tone: "warn" },
      { label: "URGENT", tone: "urgent" },
    ],
    screens: [
      { src: "/projects/riyalog/dashboard.webp", alt: "Demo garage dashboard showing the vehicle and recent costs" },
      { src: "/projects/riyalog/service-record.webp", alt: "Add service record form with sample mileage, service type, and cost" },
      { src: "/projects/riyalog/vehicle-history.webp", alt: "Vehicle details with sample mileage, oil-change history, and next service" },
    ],
  },
  {
    name: "FitCheck",
    image: { src: "/projects/fitcheck.webp", alt: "FitCheck job match results and local CV manager" },
    role: "Solo build — product design, Chrome MV3 engineering, matching algorithm",
    description:
      "Built a Chrome extension that compares a CV against the current job posting entirely on-device. The deterministic matcher prioritizes stated requirements, and the dependency-free PDF/DOCX parser resolves subset-font maps so it can recover text from common exports.",
    meta: "2026 · Chrome extension",
    kind: "Personal project",
    tags: ["Chrome MV3", "JavaScript", "Algorithm design", "PDF/DOCX parsing", "Automated testing"],
    repo: "https://github.com/pathmakantha/FitCheck",
  },
  {
    name: "CulturaLearn",
    image: { src: "/projects/culturalearn.webp", alt: "CulturaLearn learner dashboard, teacher dashboard, and student engagement analytics" },
    role: "Full-stack product engineer — mobile architecture, UI system and data model",
    description:
      "Designed a single Expo app for learners and teachers across 20+ screens. I built role-guarded navigation, typed Redux state, a shared design system, and the REST API and data model behind quizzes, lessons, and class analytics.",
    meta: "iOS & Android",
    kind: "Academic project",
    tags: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "Axios", "REST API"],
    repo: "https://github.com/pathmakantha/CulturalLearn-Mobile",
  },
  {
    name: "Ceylora",
    image: { src: "/projects/gogo.png", alt: "Ceylora trip planner prototype screens showing destination discovery and itinerary planning" },
    role: "Mobile product engineer",
    description:
      "Built budget-based itinerary setup, destination discovery, and OTP sign-in for a Sri Lanka trip planner. The React Native app uses Firebase Authentication and i18next, with English implemented and five languages scaffolded.",
    meta: "iOS & Android",
    kind: "Personal project",
    tags: ["React Native", "TypeScript", "Redux Toolkit", "Firebase", "NativeWind", "i18next"],
    repo: "https://github.com/pathmakantha/gogo-mobile",
  },
];

/**
 * Earlier work and university projects — kept for range, deliberately compact
 * so they never compete with the four above.
 */
export const earlier: readonly Project[] = [
  {
    name: "ALT OS launch tooling",
    description:
      "M.Sc. thesis. A Python utility to launch and manage electronic functional equipment on a Raspberry Pi 4 running ALT Linux, covering sensors, Arduino modules and command-line control. Graded Excellent.",
    meta: "2022",
    kind: "M.Sc. thesis",
    tags: ["Python", "ALT Linux", "Raspberry Pi 4", "Arduino"],
    repo: "https://github.com/pathmakantha/1148-ALT-Linux-Raspberry-PI-4",
  },
  {
    name: "EazyGo",
    description:
      "Peer-to-peer vehicle rental platform concept for the Sri Lankan market, covering vehicle discovery, booking workflows and operator-side management.",
    meta: "Mobile",
    kind: "Concept",
    tags: ["React Native", "JavaScript", "REST APIs"],
  },
  {
    name: "ID tampering detection",
    description:
      "Machine-learning pipeline for detecting forged and altered identity documents from scanned images.",
    meta: "2019",
    kind: "University project",
    tags: ["Python", "Machine learning", "Image processing"],
    repo: "https://github.com/pathmakantha/ID-Card-Tampering",
  },
  {
    name: "IP-stack video surveillance",
    description:
      "Networked video-recording solution for premises monitoring over an IP stack.",
    meta: "2021",
    kind: "University project",
    tags: ["Networking", "Systems design"],
  },
];
