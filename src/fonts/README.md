# Fonts

Self-hosted so the build needs no network access and there is no request to a
third-party font CDN at runtime.

| File | Family | Source |
|---|---|---|
| `InstrumentSans-Variable.woff2` | Instrument Sans (variable, 400–700, latin) | `@fontsource-variable/instrument-sans` |
| `DMMono-300/400/500.woff2` | DM Mono (latin) | `@fontsource/dm-mono` |
| `NotoSansSinhala-Variable.woff2` | Noto Sans Sinhala (variable, sinhala subset) | `@fontsource-variable/noto-sans-sinhala` |

All three are licensed under the SIL Open Font License 1.1 — see the `LICENSE-*.txt`
files in this folder.

To refresh them, run `yarn fonts:sync` (installs the Fontsource packages into a
temp folder, copies the files here, cleans up).
