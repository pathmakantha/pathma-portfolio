export type Role = {
  title: string;
  company: string;
  period: string;
  badge?: { text: string; tone: "accent" | "live" };
  points: readonly string[];
};

export const experience: readonly Role[] = [
  {
    title: "Software Engineer",
    company: "CodeScale (Pvt) Ltd., Sri Lanka",
    period: "Jan 2025 — Now",
    badge: { text: "Current", tone: "live" },
    points: [
      "Own the technical design of features end to end, from story breakdown through release, across web and mobile (iOS & Android).",
      "Built a reusable component library in React, TypeScript and Redux Toolkit used across projects.",
      "Moved server state onto React Query, cutting unnecessary re-renders and tightening responsiveness.",
      "Implemented Firebase services and deployed application infrastructure on AWS.",
      "Run code review, keep unit-testing standards in place, and mentor junior developers.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "CodeScale (Pvt) Ltd., Sri Lanka",
    period: "Jan 2024 — Jan 2025",
    badge: { text: "Promotion", tone: "accent" },
    points: [
      "Developed and maintained scalable web and mobile applications in React and React Native.",
      "Shaped feature architecture, integrated third-party services, optimised API interaction.",
      "Improved performance and diagnosed production issues alongside backend, QA and design.",
    ],
  },
  {
    title: "Software Engineer (Intern)",
    company: "CodeScale (Pvt) Ltd., Sri Lanka",
    period: "Apr 2023 — Jan 2024",
    points: [
      "Supported development and maintenance of web and mobile applications in React and React Native.",
      "Contributed to code reviews, testing and bug fixes under senior engineer guidance.",
    ],
  },
] as const;
