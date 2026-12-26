# YŪGEN — Beyond the Moon

[Watch the film](https://yugen-beyond-the-moon.vercel.app) · [Artwork and prompts](ARTWORK_EDITS.md) · [Production notes](PROGRESS.md)

On the last train of the night, Sora carries a brass lantern through seven illustrated worlds. An original fictional release concept by Tejas Sawant. The Moon Devs did not produce this film.

Scroll or swipe to travel. Use the chapter rail or the bracket keys to jump. Sound starts on request. Skip to Trailer opens the screening room, followed by the score, credits, downloads and replay.

## Run locally

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## How it works

- React, TypeScript and Vite serve the release. Fonts, artwork and media are local.
- Native scrolling and GSAP ScrollTrigger drive the weighted timeline in [Experience](src/experience/Experience.tsx). [CinemaStage](src/components/CinemaStage.tsx) owns the single visible Canvas 2D surface, animation clock, frame buffer and transition snapshot. An incoming chapter must decode all its images and render before it can replace the current one. Adjacent cuts dissolve over 240 ms. Distant jumps go directly to the requested frame.
- [Chapter painters](src/scenes/chapters/) use a common 1600 × 900 space. Portrait framing keeps the subjects together and extends the scene colours into space for text. Reduced motion selects a still composition from each chapter. The opening painter keeps the [original filename](src/components/Scene01Pixi.tsx) for continuity.
- [Rail projection](src/scenes/chapters/rail.ts) maps the painted express to each track at physical pixel boundaries. The projected layer is reused until the camera or train moves. [Sora's rig](src/scenes/chapters/traveller.ts) separates her forearm and lamp for the release.
- [Release configuration](src/config/release.ts) controls credits, poster, the 48-second teaser and the existing instrumental score. The teaser contains pre-rendered footage. The interactive journey uses no video or exported frame sequences. The earlier experiments and original artwork remain available in Git.

## Browser checks

Install Python, Playwright for Python and Pillow. Run `python -m playwright install chromium`. With the preview server running, use PowerShell to capture all chapters and exercise navigation, media, downloads, network delays and accessibility.

```powershell
$env:FILM_URL = "http://127.0.0.1:4173"
python scripts/check_film.py
python scripts/test_journey.py
$env:RECORD = "1"
python scripts/test_journey.py
```

The scripts write local evidence under `test-results/`. Inspect the images and recording alongside the automated results. The early storyboards, generation handoffs and video plans document earlier stages of the project.
