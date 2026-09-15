export type Role = {
  title: string;
  company: string;
  /** Exact dates. The current role deliberately has no end date. */
  period: string;
  badge?: { text: string; tone: "accent" | "live" };
  points: readonly string[];
};

/**
 * One employer, two promotions, no gaps — the strongest signal on the page.
 * `progression` drives the visual ladder above the timeline; keep the two in sync.
 */
export const progression = ["Intern", "Associate Software Engineer", "Software Engineer"] as const;

export const experience: readonly Role[] = [
  {
    title: "Software Engineer",
    company: "CodeScale (Pvt) Ltd., Sri Lanka",
    period: "08 Jan 2025 — Present",
    badge: { text: "Current", tone: "live" },
    points: [
      "Own technical design and delivery of features end-to-end, from story breakdown and implementation through release across web and mobile (iOS and Android).",
      "Built a reusable React/TypeScript component library used across projects, standardising shared UI patterns.",
      "Migrated server-state management to React Query, simplifying cache management and reducing unnecessary re-renders across application flows.",
      "Integrated REST APIs for authentication, data synchronisation and core application workflows.",
      "Implemented Firebase services and deployed application infrastructure on AWS.",
      "Conduct code reviews, maintain unit-testing standards, and mentor junior developers through implementation and technical guidance.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "CodeScale (Pvt) Ltd., Sri Lanka",
    period: "08 Jan 2024 — 08 Jan 2025",
    badge: { text: "Promotion", tone: "accent" },
    points: [
      "Developed and maintained production web and mobile applications in React and React Native.",
      "Shaped feature architecture, integrated third-party services, and optimised API interactions.",
      "Improved application performance and diagnosed production issues across the stack.",
      "Worked cross-functionally with backend engineers, QA and UI/UX designers through delivery.",
    ],
  },
  {
    title: "Software Engineer (Intern)",
    company: "CodeScale (Pvt) Ltd., Sri Lanka",
    period: "10 Apr 2023 — 08 Jan 2024",
    points: [
      "Supported development and maintenance of web and mobile applications in React and React Native.",
      "Contributed to code reviews, testing and bug fixes under senior engineer guidance.",
    ],
  },
] as const;
