# YŪGEN progress

Updated: 2026-12-25

## Current status

Canonical reference sheets (**Sora**, **Tsukikage No. 09**) and **7 unique theatrical anime master WebP plates** covering **Scenes 01, 02, 03, 04A, 04B, 04C, and 05** are generated, integrated into the native vertical scroll experience, verified in Chromium, and committed in `C:\Yugen`.

## Generated & Optimized Assets (`C:\Yugen\public\assets\`)
| File | Dimensions | Size |
| :--- | :---: | :---: |
| `references/ref-sora-sheet.webp` | `1344×756` | `59.8 KB` |
| `references/ref-train-sheet.webp` | `1344×756` | `99.9 KB` |
| `scenes/scene-01-invitation.webp` | `1600×900` | `130.5 KB` |
| `scenes/scene-02-station.webp` | `1600×900` | `190.2 KB` |
| `scenes/scene-03-carriage.webp` | `1600×900` | `151.4 KB` |
| `scenes/scene-04a-underwater.webp` | `1600×900` | `170.3 KB` |
| `scenes/scene-04b-sakura.webp` | `1600×900` | `231.1 KB` |
| `scenes/scene-04c-islands.webp` | `1600×900` | `198.8 KB` |
| `scenes/scene-05-observatory.webp` | `1600×900` | `133.5 KB` |

## Verification & Post-QA Fixes
- `npx tsc --noEmit && npm run build`: **PASS** (`0` errors; `index.js` `99.73 kB` gzip, `index.css` `4.86 kB` gzip).
- Chromium QA (`1440×900` & `390×844`): **PASS** — `0` console errors, `0` GSAP warnings, `0` 404s (`49/49` requests `200`), zero horizontal overflow, reverse scroll verified.
- Post-QA fixes applied:
  1. Moved `#premiere` placeholder (`PremiereHold`) out of `Traveller.tsx` so Scene 03 flows directly into `04A → 04B → 04C → 05 → #premiere`.
  2. Removed fade-to-zero scrub opacity on `04A/04B/04C` captions so all poetic scene lines remain visible while scrolling through each world.
  3. Refined desktop `YŪGEN` `.invite-copy` width/scale to clear Sora's hair completely, and shifted mobile Scene 05 `object-position: 62% 45%` to frame the golden armillary observatory & moon.

## Remaining Work (Per Scope, Not Started)
- Scene `06` — The Premiere (dedicated poster + working MP4 trailer player).
- Scene `07` — The Soundtrack (original audio + square album art + real RMS waveform).
- Scene `08` — The Return (golden sunrise finale, honest credits, replay & optional discreet Studio Editor).
