export type Tier = {
  id: "production" | "working" | "academic";
  label: string;
  note: string;
  items: readonly string[];
};

/**
 * Deliberately split by depth of experience. Do not flatten this into one list —
 * the distinction is the point, and it has to hold up in an interview.
 */
export const tiers: readonly Tier[] = [
  {
    id: "production",
    label: "Production",
    note: "Built, shipped and maintained on real products.",
    items: [
      "React", "React Native (iOS & Android)", "Next.js", "TypeScript",
      "JavaScript ES6+", "Redux Toolkit", "React Query", "Tailwind CSS",
      "HTML5 / CSS3", "Node.js", "Express.js", "REST API design",
      "Serverless", "AWS", "Firebase", "MySQL", "SQL Server", "Git",
      "CI/CD", "Linux", "Bash",
    ],
  },
  {
    id: "working",
    label: "Working knowledge",
    note: "Used in earnest, not my strongest ground.",
    items: ["Docker", "Kubernetes", "Microservices", "Angular", "PHP"],
  },
  {
    id: "academic",
    label: "Academic & personal",
    note: "University and side projects only.",
    items: ["Python", "Java", "C#", "C++", "C"],
  },
] as const;

export const ticker: readonly string[] = [
  "React", "React Native", "TypeScript", "Next.js", "Node.js",
  "Redux Toolkit", "React Query", "Express", "REST APIs",
  "AWS", "Firebase", "Serverless", "MySQL", "CI/CD", "Linux",
] as const;
