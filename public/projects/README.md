# Card images

One 1920×1080 image per project, referenced from `src/content/projects.ts`.

Phone-based projects are three-up composites on a **transparent** background,
so the card surface shows through and the same file is correct in both the light
and dark themes. FitCheck is its own designed 16:9 art, used as-is.

Sources live in `assets/projects/` (outside `public/`, so they aren't served).
Regenerate from those rather than re-downloading from Upwork.

A project with no `image` renders as a text card. That is a supported state —
never add a stock or generated placeholder to fill the gap.
