# YŪGEN progress

Updated: 2026-12-25

## Current status

Canonical reference sheets (**Sora** and **Tsukikage No. 09**) and production-quality theatrical anime master artwork for **Scenes 01–03** are generated, optimized to WebP, integrated into `src/config/release.ts`, and verified in Chromium across `1440×900`, `1920×1080`, `390×844`, and `375×667`.

## Generated & Optimized Assets (`C:\Yugen\public\assets\`)
- `references/ref-sora-sheet.webp` — `1344×756` (`59.8 KB`)
- `references/ref-train-sheet.webp` — `1344×756` (`99.9 KB`)
- `scenes/scene-01-invitation.webp` — `1600×900` (`130.5 KB`)
- `scenes/scene-02-station.webp` — `1600×900` (`190.2 KB`)
- `scenes/scene-03-carriage.webp` — `1600×900` (`151.4 KB`)

## Completed Scenes
- **Scene 01 — The Invitation:** Real painted moonlit valley, giant full moon, Sora w/ brass lantern, subtle fireflies & parallax zoom.
- **Scene 02 — Midnight Station:** Real painted wooden lantern station & *Tsukikage* glowing crescent headlamp, scroll-linked gold moon-phase sliding door portal revealing the real carriage art inside.
- **Scene 03 — The Traveller:** Real painted walnut & plum-burgundy velvet interior, Sora & her window reflection, brass lantern, clean serif subtitle copy.

## Verification & Post-QA Polish
- `npx tsc --noEmit && npm run build`: **PASS** (`0` errors; `index.js` `98.28 kB` gzip, `index.css` `4.44 kB` gzip).
- Chromium QA (`1440×900`, `1920×1080`, `390×844`, `375×667`): **PASS** — zero console errors, zero 404s (`42/42` requests `200`), zero horizontal overflow, reverse scroll verified.
- Post-QA fixes applied:
  1. Lifted/scaled `.invite-copy` into open upper-left indigo sky so `YŪGEN` clears Sora's head & scarf on both desktop and mobile (`390×844` / `375×667`) and added breathing room for the `Ū` macron.
  2. Guarded legacy SVG GSAP tweens with `if (!release.scenes.*)` to eliminate all 22 harmless missing-target warnings.
  3. Adjusted mobile Scene 02 `object-position: 18% 50%` so the glowing crescent headlamp stays framed.

## Honest Limitations & Next Steps
- **Scene 03 moon phase note:** Outside the carriage window, the moon painted by the model is a crescent while Scene 01 shows a full moon (follow-up edit hit HTTP 503 capacity error).
- **Dedicated 9:16 mobile plates:** Not yet generated; Scene 01 desktop plate crops the far-right moon on narrow portrait phones.
- **Remaining scenes (not started by design):** Scenes `04a` (Underwater Memory Sea), `04b` (Cherry Blossom Garden), `04c` (Floating Cloud Islands), `05` (Beyond the Moon observatory), `06` (Premiere trailer & poster), `07` (Soundtrack), and `08` (Sunrise return & credits).
