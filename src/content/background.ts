export type Entry = {
  title: string;
  org: string;
  detail: string;
  /** Extra classification worth its own emphasis, e.g. degree honours. */
  highlight?: string;
  /**
   * Kept in the data but not rendered on the public site. School-level results
   * no longer help recruiter conversion at this career stage; they are retained
   * here because the CV and other documents still draw on them.
   */
  publicSite?: false;
};

export const education: readonly Entry[] = [
  {
    title: "M.Sc. in Computing Systems and Complexes",
    org: "National Research University Higher School of Economics (HSE University), Russia",
    detail: "2021 — 2023 · GPA 8.37 / 10.00",
  },
  {
    title: "B.Sc. (Hons) in Informatics and Computer Engineering",
    org: "Moscow Automobile and Road Construction State Technical University (MADI), Russia",
    detail: "2017 — 2021 · GPA 4.76 / 5.00",
    highlight: "First Class",
  },
  {
    title: "GCE Advanced Level, Physical Science",
    org: "Central College Kuliyapitiya, Sri Lanka",
    detail: "Combined Maths B · Physics B · Chemistry C",
    publicSite: false,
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

/** What the public site renders. Source data above stays complete. */
export const publicEducation = education.filter((e) => e.publicSite !== false);
