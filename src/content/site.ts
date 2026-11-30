/**
 * The site's own origin, used for canonical tags, Open Graph, robots and the
 * sitemap — all of which are wrong if they point somewhere the site isn't.
 *
 * Resolution order:
 *   1. NEXT_PUBLIC_SITE_URL — set this once a custom domain is pointed here.
 *   2. The Vercel production domain, injected automatically on Vercel.
 *   3. localhost, for `yarn dev`.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

export const site = {
  name: "Pathma Kudagammana",
  first: "Pathma",
  last: "Kudagammana",
  role: "Software Engineer",
  /** Used in the page title after the name — keep it short and scannable. */
  roleLine: "Software Engineer · React, React Native, TypeScript",
  url: resolveSiteUrl(),
  description:
    "Software Engineer with 3+ years of production experience building web and mobile products in TypeScript, React, React Native, Next.js and Node.js. Open to remote roles with international product teams.",
  location: "Sri Lanka",
  timezone: "UTC+5:30",
  /** Availability line — timezone first; location is secondary for remote hiring. */
  availability: "Open to remote opportunities",
  email: "pathmakantha@gmail.com",
  cv: "/Pathma-Kudagammana-CV.pdf",
  links: {
    linkedin: "https://linkedin.com/in/pathmakantha",
    github: "https://github.com/pathmakantha",
  },
  greetings: [
    { text: "Hi, I'm", script: "latin" },
    { text: "ආයුබෝවන්, මම", script: "sinhala" },
    { text: "Здравствуйте, я", script: "latin" },
  ],
  intro: [
    "Software Engineer building and shipping production web and mobile products with **TypeScript, React, React Native and Next.js**.",
    "**3+ years of production experience** across frontend, mobile, APIs and cloud infrastructure — three years at one product company, **promoted twice** from intern to Software Engineer.",
    "Looking for a remote role with an international product team.",
  ],
  pitch:
    "I'm open to remote roles with international product teams. I'm particularly interested in TypeScript-based products across web and mobile — especially fintech, payments and e-commerce.",

  /** The at-a-glance panel beside the hero. Everything a screener checks first. */
  facts: [
    { label: "Role", value: "Software Engineer, CodeScale" },
    { label: "Based", value: "Sri Lanka · UTC+5:30" },
    { label: "Builds", value: "Web · iOS · Android" },
    { label: "Speaks", value: "Sinhala · English · Русский" },
    { label: "Seeking", value: "Remote, international team" },
  ],

  /**
   * The proof strip. Every figure here is countable from the rest of the site —
   * no engagement numbers, no invented impact.
   */
  proof: [
    { figure: "3 yrs", caption: "at one product company" },
    { figure: "2", accent: "×", caption: "promoted, intern to engineer" },
    { figure: "2", caption: "computing degrees, studied in Russian" },
    { figure: "3", caption: "working languages" },
  ],
} as const;

/**
 * Nav entries. "notes" is deliberately absent: nothing is published yet, and a
 * section of unwritten articles reads worse to a recruiter than no section.
 * Add it back alongside the first published note.
 */
export const sections = [
  { id: "work", label: "Work", index: "01" },
  { id: "build", label: "Deep dive", index: "02" },
  { id: "experience", label: "Experience", index: "03" },
  { id: "stack", label: "Stack", index: "04" },
  { id: "background", label: "Background", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
] as const;

export type Language = { name: string; level: string; lang?: string };

export const languages: readonly Language[] = [
  { name: "සිංහල", lang: "si", level: "Sinhala · Native" },
  { name: "English", level: "Professional working proficiency" },
  { name: "Русский", lang: "ru", level: "Professional working proficiency · 6 years in Russia" },
];
