# YŪGEN — Beyond the Moon (幽玄)

An interactive, scroll-controlled animated short-film release experience built around a **single persistent fullscreen Canvas** driven by native scrolling and GSAP `ScrollTrigger`.

- **Live Site:** https://yugen-beyond-the-moon.vercel.app
- **Concept Notice:** An original fictional concept by Tejas Sawant. Not a production of The Moon Devs.

## Creative Design Decisions

- **One Continuous Film, Not a Website:** Replaces stacked sections with a single fullscreen `<canvas>` where native scrolling directly scrubs animation frames forward and backward with subtle color grading and cross-dissolves.
- **Minimal Text, Maximum Atmosphere:** Short poetic overlays fade in only after the opening hero clears, letting Sora's animated journey carry the story.
- **8 FPS Desktop / 6 FPS Mobile WebP Sequences:** Balances crisp anime linework and smooth scroll-scrub responsiveness against fast progressive loading (17.6 MB desktop / 5.8 MB mobile total, streamed per chapter).
- **Direct Screening Room Access:** Users can watch the full 48s teaser, download the poster/score, or toggle sound immediately without being trapped behind a loader.

## Highlights

- **Single Persistent Fullscreen `<canvas>`:** One continuous film stage renders 7 unique animated anime sequences converted via FFmpeg into optimized **desktop** (`1152×648`, 8 fps) and **mobile** (`640×360`, 6 fps) WebP frame sequences.
- **Bidirectional Scroll Scrubbing:** Native scroll + GSAP `ScrollTrigger` maps scroll progress directly to animation frames forward and backward with inertial smoothing, subtle color grading, vignette, and cross-dissolves.
- **Progressive Asset Loading:** Opening sequence keyframes stream first so playback begins immediately; neighboring sequences prefetch ahead of the scroll position.
- **Restrained Atmospheric FX:** Subtle environmental particles (fireflies, dust motes, underwater bubbles, sakura petals, cloud motes, stars, dawn light) layered cleanly over real character-animated frames.
- **Optional Immersive Sound:** Toggleable top-bar sound control pairs the real procedural score (`yugen-score.mp3`) with a gentle chapter-reactive Web Audio wind bed, automatically pausing when the trailer plays.
- **Screening Room & Release Pack:** Real HTML5 teaser player (`yugen-teaser-v2.mp4`, 0:48), downloadable theatrical poster (`yugen-poster.jpg`), interactive soundtrack waveform scrubber (`yugen-score.mp3`), share button, replay link, and honest credits.
- **Accessibility & Motion:** Keyboard chapter navigation (`[` / `]`), direct **Skip to Trailer** control, chapter rail, `prefers-reduced-motion: reduce` support, and mobile-optimized frame tiers.

## Sequences

| # | Sequence | Desktop WebP (`1152×648`) | Mobile WebP (`640×360`) |
|---|---|---|---|
| 01 | The Invitation | 47 frames | 35 frames |
| 02 | No. 09 Tsukikage (Carriage) | 64 frames | 48 frames |
| 03 | Submerged Viaduct | 48 frames | 36 frames |
| 04 | Petals at Dusk (Sakura) | 48 frames | 36 frames |
| 05 | Above the Clouds (Islands) | 48 frames | 36 frames |
| 06 | Beyond the Moon (Observatory) | 64 frames | 48 frames |
| 07 | First Light (Return) | 48 frames | 36 frames |

*Total:* 367 desktop frames (~17.6 MB streamed progressively) · 275 mobile frames (~5.8 MB streamed progressively).

> Note: Existing source clip `03-carriage.mp4` is an identical copy of `02-station.mp4`, so the 7 unique clips are used without duplication.

## Tech Stack

- **React 18** + **TypeScript** + **Vite 5**
- **GSAP 3 + ScrollTrigger**
- **HTML5 Canvas 2D** + **Web Audio API**
- **FFmpeg (`libwebp`)** for WebP frame sequence encoding

## Development

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Project Structure

- `src/components/FilmCanvas.tsx` — Persistent fullscreen Canvas, progressive WebP loader, cross-dissolves, color grading & environmental particles
- `src/components/AmbientAudio.tsx` — Chapter-reactive subtle Web Audio atmospheric bed
- `src/components/Chrome.tsx` — Minimal wordmark, Sound toggle, Skip to Trailer, Chapter rail, progress bar
- `src/config/filmSequences.ts` — Sequence metadata, frame counts, focal points, tint grades, pacing weights
- `src/config/release.ts` — Release copy, trailer/score/poster paths, credits
- `src/experience/Experience.tsx` — Unified scroll-driven film track + Screening Room + Soundtrack + Credits
- `src/scenes/Premiere.tsx` — Trailer player & downloadable poster
- `src/scenes/Soundtrack.tsx` — Interactive waveform audio player
- `src/styles/film.css` — Film canvas, minimal overlays, loader, responsive & reduced-motion styles
- `public/assets/frames/{desktop,mobile}/` — Optimized WebP frame sequences
