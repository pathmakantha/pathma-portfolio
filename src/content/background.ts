export type Entry = { title: string; org: string; detail: string };

export const education: readonly Entry[] = [
  {
    title: "M.Sc. in Computing Systems and Complexes",
    org: "HSE University (Higher School of Economics), Russia",
    detail: "2021 — 2023 · GPA 8.37 / 10.00",
  },
  {
    title: "B.Sc. (Hons) in Informatics and Computer Engineering",
    org: "MADI, Moscow, Russia",
    detail: "2017 — 2021 · GPA 4.76 / 5.00",
  },
  {
    title: "GCE Advanced Level, Physical Science",
    org: "Central College Kuliyapitiya, Sri Lanka",
    detail: "Combined Maths B · Physics B · Chemistry C",
  },
] as const;

export const certifications: readonly Entry[] = [
  {
    title: "Claude Code in Action",
    org: "Anthropic — AI-assisted software development",
    detail: "2026",
  },
  {
    title: "DevOps: Containerization and CI/CD Technologies",
    org: "MIEM HSE Summer School",
    detail: "2022",
  },
  {
    title: "Project Management",
    org: "Additional Competencies for Graduate Students, HSE",
    detail: "2022",
  },
  {
    title: "Python Developer Essentials",
    org: "Immersive Bootcamp",
    detail: "2022",
  },
] as const;
