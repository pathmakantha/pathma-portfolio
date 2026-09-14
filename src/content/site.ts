/**
 * The site's own origin, used for canonical tags, Open Graph, robots and the
 * sitemap — all of which are wrong if they point somewhere the site isn't.
 *
 * Resolution order:
 *   1. NEXT_PUBLIC_SITE_URL — set this once a custom domain is pointed here.
 *   2. The Vercel production domain, injected automatically on Vercel.
 *   3. localhost, for `yarn dev`.
 *
 * So a fresh deploy is correct with no configuration, and stays correct when
 * a domain is added.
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
  role: "Full-Stack Software Engineer",
  url: resolveSiteUrl(),
  description:
    "Full-Stack Software Engineer building web and cross-platform mobile products with React, React Native, Next.js and TypeScript. Based in Sri Lanka, open to remote roles.",
  location: "Sri Lanka",
  timezone: "UTC+5:30",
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
    "Full-Stack Software Engineer. I build web and cross-platform mobile products with **React, React Native, Next.js and TypeScript**, backed by Node, REST APIs and serverless infrastructure on AWS and Firebase.",
    "Three years at one product company — **promoted twice**, from intern to Software Engineer. Before that, two computing degrees in Moscow, in Russian.",
    "I work in English, Sinhala and Russian, and I'm looking for a remote role with an international team.",
  ],
  pitch:
    "Open to remote roles with international teams, and to relocation. Product companies working in TypeScript across web and mobile are the best fit — fintech, payments and e-commerce especially.",
} as const;

export const sections = [
  { id: "work", label: "Featured work", index: "01" },
  { id: "notes", label: "Notes", index: "02" },
  { id: "experience", label: "Experience", index: "03" },
  { id: "stack", label: "Stack", index: "04" },
  { id: "background", label: "Background", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
] as const;

export const languages = [
  { name: "Sinhala", level: "Native" },
  { name: "English", level: "Professional working" },
  { name: "Русский", level: "Professional working · 6 years in Russia" },
] as const;
