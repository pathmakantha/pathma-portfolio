# pathma.dev

Personal portfolio site for Pathma Kudagammana — Full-Stack Software Engineer.

Static, dependency-light, and built to be read by a hiring manager in about
ninety seconds.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript, `strict` + `noUncheckedIndexedAccess` |
| Styling | Tailwind CSS v4 (CSS-first config, no `tailwind.config.js`) |
| Fonts | Instrument Sans, DM Mono, Noto Sans Sinhala — self-hosted via `next/font/local` |
| Animation | CSS transitions, driven by one small `IntersectionObserver` |
| Themes | Light and dark, token-driven, with an explicit toggle |
| Package manager | Yarn 4, pinned via `packageManager` + Corepack |
| Runtime deps | `next`, `react`, `react-dom`. That's the whole list. |

## Commands

Yarn 4 is pinned in `package.json`. Corepack ships with Node, so enable it once
and the right Yarn is provisioned automatically — no global install:

```bash
corepack enable
yarn install
```

```bash
yarn dev         # http://localhost:3000
yarn build       # production build
yarn start       # serve the production build
yarn lint        # eslint
yarn typecheck   # tsc --noEmit
yarn fonts:sync  # refresh src/fonts from Fontsource
```

## Layout

```
src/
  app/
    layout.tsx            fonts, metadata, JSON-LD, the animation failsafe
    page.tsx              section order
    globals.css           design tokens + the non-utility CSS
    opengraph-image.tsx   social card, generated at build time
    robots.ts sitemap.ts
  components/             one file per section, plus three shared primitives
  content/                all copy and data, typed
  fonts/                  self-hosted woff2 + OFL licences
```

## Theming

Light and dark, both first-class. Every colour is a custom property defined in
`src/app/globals.css`: the base `@theme` block is the light palette, and two
blocks override it — one for `prefers-color-scheme: dark` (scoped so an explicit
light choice still wins), one for `[data-theme="dark"]`.

**Components never hard-code a colour.** If you find yourself writing
`text-[#somehex]`, add a token instead — a literal is correct in at most one of
the two themes.

The viewer's choice is stored in `localStorage` and applied by a blocking script
in `layout.tsx` before first paint; applying it in React would flash the wrong
theme on every load. With no stored choice the OS preference wins, and the page
follows it live.

## Three decisions worth knowing about

**Content never depends on JavaScript.** Reveal animations are CSS, and their
hidden state only applies under `html[data-anim]`, which a blocking inline
script sets before first paint. If the bundle is slow, blocked or broken, a
2.5-second failsafe strips the attribute and forces everything visible. The
worst case is a page with no animation — never a blank page. This is also why
there is no animation library: `motion` was installed, then removed once it
became clear a 30 kB dependency was animating a dropdown and a fade.

**Skills are tiered on purpose.** `src/content/stack.ts` splits into
Production / Working knowledge / Academic & personal. Do not flatten it. The
distinction is the most credible thing on the page and it has to survive an
interview.

**Yarn is pinned, not assumed.** `packageManager: "yarn@4.18.0"` means anyone
cloning gets that exact Yarn through Corepack, rather than whatever happens to
be on their PATH. `.yarnrc.yml` sets `nodeLinker: node-modules` — Next.js and
Tailwind both expect a real `node_modules` tree, and PnP buys nothing here.

## Editing

All copy lives in `src/content/`. Changing a job title, adding a project or
publishing a note is a data edit — components should not need to be touched.

Project cards only render a `↗` when they have a real `href`. Leave it unset
rather than linking somewhere that isn't live.

## Notes / blog

`src/content/notes.ts` currently holds honest placeholders — nothing claims to
be published. When the first post is written, either point `href` at it, or add
MDX (`@next/mdx`) with a `src/app/notes/[slug]` route. Not worth the
dependencies until then.

## Deploying

Every route is static, so anything that serves files will do.

- **Vercel** — import the repo, no configuration needed.
- **Cloudflare Pages / Netlify** — build `npm run build`.

Before going live, set the real domain in `src/content/site.ts` (`url`). It
feeds the canonical tag, Open Graph tags, `robots.txt` and `sitemap.xml`.
