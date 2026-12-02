export type Project = {
  name: string;
  /** Lead with the engineering contribution, not a product pitch. */
  description: string;
  /** What he actually did — the line recruiters look for. */
  role?: string;
  /** Short, scannable technical facts. Only verifiable ones belong here. */
  highlights?: readonly string[];
  meta: string;
  /** Academic / personal / professional context, stated plainly. */
  kind?: string;
  tags: readonly string[];
  /** Public GitHub repo. Renders the ↗ and makes the card clickable. */
  repo?: string;
  /** Live site or store listing, when there is one. */
  href?: string;
  /** Path under /public — see public/projects/README.md. */
  image?: string;
  /**
   * This project's art is composed as a 16:9 picture and survives being cropped
   * to a band, so it can carry the full-bleed frame at the top of Work. The
   * three-up phone composites are not: they are built to bleed off the bottom
   * edge of a card, and cropping them full-bleed leaves phone midriffs. Flag
   * only art that was designed as a whole image. No flag, no frame.
   */
  wide?: boolean;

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
 * Featured work. Copy is condensed from Pathma's own Upwork descriptions and
 * verified against the repos; do not embellish it, and do not add metrics that
 * are not measurable from the source.
 */
export const projects: readonly Project[] = [
  {
    name: "CulturaLearn",
    image: "/projects/culturalearn.png",
    role: "Full-stack product engineer — mobile architecture, UI system and data model",
    description:
      "Designed and built a single React Native + Expo codebase serving two role-based experiences across 20+ screens. Owned the architecture throughout: typed Redux Toolkit state, file-based routing, role-guarded navigation and a tokenised design system, over a REST API and data model I designed. Learner side covers AI conversation practice, gamified quizzes and cultural scenarios; teacher side covers lesson planning, progress tracking and class analytics.",
    highlights: ["20+ screens", "Two role-based experiences", "Typed Redux Toolkit state"],
    meta: "iOS & Android",
    kind: "Academic project",
    tags: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "Axios", "REST API"],
    repo: "https://github.com/pathmakantha/CulturalLearn-Mobile",
  },
  {
    name: "FitCheck",
    image: "/projects/fitcheck.png",
    wide: true,
    role: "Solo build — product design, Chrome MV3 engineering, matching algorithm",
    description:
      "A Chrome extension that scores a CV against the job post in the current tab. Wrote a deterministic scoring engine that weights stated requirements above nice-to-haves, and dependency-free PDF/DOCX extraction that resolves subset-font CMaps, where naive parsers return unreadable glyphs. All processing is local: nothing is uploaded and there is no backend.",
    highlights: ["Chrome MV3", "On-device processing", "~3ms scan in local benchmarks", "62 automated checks"],
    meta: "2026 · Chrome extension",
    kind: "Personal project",
    tags: ["Chrome MV3", "JavaScript", "Algorithm design", "PDF/DOCX parsing", "Automated testing"],
    repo: "https://github.com/pathmakantha/FitCheck",
  },
  {
    name: "AutoCare",
    image: "/projects/autocare.png",
    role: "Full-stack product engineer — mobile, API and data layer",
    description:
      "Built the mobile client and the service behind it. Modelled vehicles, odometer readings and licence, insurance, emission and service expiry in PostgreSQL via Prisma, and derived HEALTHY / DUE SOON / URGENT state and reminders from that model rather than storing status. Expo client over an Express REST API with JWT auth and Firebase Admin for Google sign-in, plus a guest mode backed by local persistence.",
    highlights: ["Monorepo: mobile + API", "Derived status model", "JWT + Firebase Admin auth"],
    meta: "2025 · Mobile + API",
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
      { src: "/projects/autocare/screen1.webp", alt: "Garage home screen: vehicle cards with service status, an oil-change alert and recent activity" },
      { src: "/projects/autocare/screen2.webp", alt: "Log Service form: vehicle, service type, date, odometer reading, cost, shop and notes" },
      { src: "/projects/autocare/screen3.webp", alt: "Vehicle detail: total mileage, spend and a dated service timeline" },
    ],
  },
  {
    name: "Gogo",
    image: "/projects/gogo.png",
    role: "Mobile product engineer",
    description:
      "A React Native trip planner that assembles a Sri Lanka itinerary around the traveller's budget. Built budget-driven setup with a live slider, a discover feed and a full auth flow including OTP verification, on native Firebase Authentication and Redux Toolkit. Wired i18next for localisation with English complete and five further languages scaffolded, on React Native's New Architecture.",
    highlights: ["React Native New Architecture", "Multi-language via i18next", "OTP auth flow"],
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
