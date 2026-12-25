# YŪGEN — Beyond the Moon (`幽玄`)

An original fictional anime short-film release website created by **Tejas Sawant** (Lunar Frame) for **The Moon Devs** *Vibe Coder Intern – UI/UX Design Experience* assignment (*Option 1: Release Page*).

> **Disclosure:** *YŪGEN — Beyond the Moon* is an original fictional concept release created specifically for portfolio evaluation. It is not an actual production of The Moon Devs. Artwork is AI-assisted concept illustration, the teaser is an animated concept teaser composed from painted stills, and the soundtrack is a procedural instrumental piece.

## Experience Overview

Built as a continuous, native-scroll cinematic journey requiring zero mandatory clicks or puzzles:

1. **01 · The Invitation** — Moonlit valley railway, Sora with her brass lantern, drifting clouds & title reveal.
2. **02 · The Midnight Station** — Lantern-lit wooden station, *Tsukikage No. 09* arrival, gold moon-phase sliding door portal.
3. **03 · The Traveller** — Inside the warm walnut carriage beside the arched window.
4. **04A · Underwater Memory Sea** — Submerged turquoise architecture with live Canvas bubbles.
5. **04B · Garden of Forgotten Wishes** — Twilight violet cherry blossom garden with live drifting petals.
6. **04C · Islands Above the Sky** — Floating cloud islands and sky viaducts with drifting mist.
7. **05 · Beyond the Moon** — Celestial glass observatory and golden armillary rings.
8. **06 · The Celestial Premiere** — Vertical theatrical poster (with JPG download) and working HTML5 video player playing the **48s Animated Concept Teaser** (`H.264/AAC`, `yuv420p`, `+faststart`, `7.59 MB`).
9. **07 · Echoes of the Journey** — Rotating vinyl album sleeve, real **96-bar interactive seekable RMS waveform**, volume/mute, MP3 download, and **mutual audio exclusion** with the trailer player.
10. **08 · The Return** — Golden-peach sunrise landscape, closing line, honest credits, share (Web Share API + clipboard fallback), and replay.

## Tech Stack

- **React 18 + Vite 5 + TypeScript**
- **GSAP + ScrollTrigger** for scroll-linked parallax and transitions
- **HTML5 Video / Audio / Canvas** (zero heavy 3D libraries)
- **Python (Pillow + NumPy)** for WebP optimization & procedural D♭ major instrumental score + RMS waveform extraction
- **FFmpeg** for rendering the 48s animated concept teaser MP4

## Reusable Configuration

All release metadata, artwork paths, trailer URL (supports direct MP4, YouTube, or Vimeo), soundtrack URL, credits, and theme colors are centralized in:

```text
src/config/release.ts
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npx tsc --noEmit && npm run build
```

## License / Attribution

All concept text and source code © 2026 Tejas Sawant. Fictional demonstration project.
