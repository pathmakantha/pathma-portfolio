/**
 * Refreshes the self-hosted font files in src/fonts from Fontsource.
 * Run with: yarn fonts:sync
 *
 * The fonts live in the repo on purpose — the build must not depend on a
 * network round-trip to a font CDN, and visitors should not make one either.
 */
import { execSync } from "node:child_process";
import { cpSync, mkdtempSync, rmSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const PACKAGES = [
  "@fontsource-variable/instrument-sans",
  "@fontsource/dm-mono",
  "@fontsource-variable/noto-sans-sinhala",
];

const FILES = [
  ["@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2", "InstrumentSans-Variable.woff2"],
  ["@fontsource/dm-mono/files/dm-mono-latin-300-normal.woff2", "DMMono-300.woff2"],
  ["@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2", "DMMono-400.woff2"],
  ["@fontsource/dm-mono/files/dm-mono-latin-500-normal.woff2", "DMMono-500.woff2"],
  ["@fontsource-variable/noto-sans-sinhala/files/noto-sans-sinhala-sinhala-wght-normal.woff2", "NotoSansSinhala-Variable.woff2"],
  ["@fontsource-variable/instrument-sans/LICENSE", "LICENSE-InstrumentSans.txt"],
  ["@fontsource/dm-mono/LICENSE", "LICENSE-DMMono.txt"],
  ["@fontsource-variable/noto-sans-sinhala/LICENSE", "LICENSE-NotoSansSinhala.txt"],
];

const dest = new URL("../src/fonts/", import.meta.url).pathname;
const tmp = mkdtempSync(join(tmpdir(), "fonts-"));

try {
  // npm, not yarn: this installs into a throwaway temp folder outside the
  // project, so it must not touch this repo's lockfile or workspace config.
  console.log("Installing Fontsource packages into a temp folder…");
  execSync(`npm install --no-audit --no-fund --prefix "${tmp}" ${PACKAGES.join(" ")}`, {
    stdio: "inherit",
  });

  mkdirSync(dest, { recursive: true });
  for (const [from, to] of FILES) {
    cpSync(join(tmp, "node_modules", from), join(dest, to));
    console.log(`  ✓ ${to}`);
  }
  console.log("Fonts synced to src/fonts.");
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
