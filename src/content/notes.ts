export type NoteStatus = "Drafting" | "Planned" | "Published";

export type Note = {
  title: string;
  meta: string;
  status: NoteStatus;
  /** Set when status is "Published" — then the card links out. */
  href?: string;
  date?: string;
};

/**
 * These are honest placeholders: nothing is published yet, so nothing claims to be.
 * When the first post is written, either link it with `href` or add MDX:
 *   npm i @next/mdx @mdx-js/react
 * then a `src/app/notes/[slug]/page.tsx` route reading from `src/content/posts/*.mdx`.
 * Not worth the dependencies until post #1 exists.
 */
export const notes: readonly Note[] = [
  {
    title:
      "Moving a React Native app off hand-rolled server state onto React Query",
    meta: "React Native · TypeScript",
    status: "Drafting",
  },
  {
    title: "A component library two apps can actually share",
    meta: "React · Design systems",
    status: "Planned",
  },
  {
    title: "Shipping to the App Store and Play Store from one CI pipeline",
    meta: "CI/CD · Mobile release",
    status: "Planned",
  },
  {
    title: "What a master's in Russia taught me about debugging",
    meta: "Essay",
    status: "Planned",
  },
] as const;

/**
 * Only finished writing reaches the site. Until one of the entries above is
 * marked "Published", the Notes section renders nothing at all — a list of
 * unwritten articles reads worse to a recruiter than no list. Add the section
 * back to `sections` in site.ts alongside the first published note.
 */
export const publishedNotes = notes.filter((n) => n.status === "Published");
