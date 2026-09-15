export type Group = { label: string; items: readonly string[] };

export type Tier = {
  id: "production" | "working" | "academic";
  label: string;
  note: string;
  /** Grouped for scanning. A flat list of 21 chips is a wall, not a skill set. */
  groups: readonly Group[];
};

/**
 * Split by depth of experience. Do not flatten this into one list — the
 * distinction is the point, and it has to hold up in an interview.
 */
export const tiers: readonly Tier[] = [
  {
    id: "production",
    label: "Production",
    note: "Built, shipped and maintained on real products.",
    groups: [
      {
        label: "Frontend",
        items: [
          "React",
          "React Native (iOS & Android)",
          "Next.js",
          "TypeScript",
          "JavaScript ES6+",
          "Redux Toolkit",
          "React Query",
          "Tailwind CSS",
          "HTML5 / CSS3",
        ],
      },
      {
        label: "Backend",
        items: ["Node.js", "Express.js", "REST API design", "Serverless"],
      },
      { label: "Cloud & services", items: ["AWS", "Firebase"] },
      { label: "Database", items: ["MySQL", "SQL Server"] },
      { label: "Engineering", items: ["Git", "CI/CD", "Linux", "Bash"] },
    ],
  },
  {
    id: "working",
    label: "Working knowledge",
    note: "Used in earnest, not production depth.",
    groups: [
      { label: "", items: ["Docker", "Kubernetes", "Microservices", "Angular", "PHP"] },
    ],
  },
  {
    id: "academic",
    label: "Academic / earlier experience",
    note: "University and side projects.",
    groups: [{ label: "", items: ["Python", "Java", "C#", "C++", "C"] }],
  },
] as const;

export const ticker: readonly string[] = [
  "TypeScript", "React", "React Native", "Next.js", "Node.js",
  "Redux Toolkit", "React Query", "Express", "REST APIs",
  "AWS", "Firebase", "Serverless", "PostgreSQL", "CI/CD", "Linux",
] as const;
