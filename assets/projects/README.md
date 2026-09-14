# Source screenshots

The originals from Pathma's Upwork portfolio entries, kept out of `public/` so
they aren't served to visitors — only the composed card images in
`public/projects/*.png` are.

Keep these: the card images are generated from them, so a different crop or a
new arrangement can be rebuilt without going back to Upwork.

| Folder | Source shots |
|---|---|
| `culturalearn/` | 4 × 1170×2532 phone screens |
| `autocare/` | 3 × 1170×2532 phone screens |
| `fitcheck/` | 3 × 2560×1440 desktop, 2 × 1200×2100 |
| `gogo/` | 4 × 390×844 phone screens (1x, not @3x) |

Phone screens are composited three-up on a **transparent** background so the
card surface shows through and the same file is correct in both themes. A baked-in
background colour would be wrong in one of them.

## A note on scale

Gogo's screenshots are 1x (390×844); the others are @3x (1170×2532). Its card
image is therefore composed on a 1280×720 canvas rather than 1920×1080, so the
screens sit at roughly native pixels instead of being enlarged into softness.
`three_up(..., scale=2/3)` in the build does this.

If you ever recapture Gogo at @3x, drop the `scale` argument so it matches the rest.
