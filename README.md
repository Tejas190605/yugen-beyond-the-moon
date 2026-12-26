# YŪGEN — Beyond the Moon (`幽玄`)

An original fictional anime short-film release website created by **Tejas Sawant** (Lunar Frame) for **The Moon Devs** *Vibe Coder Intern – UI/UX Design Experience* assignment (*Option 1: Release Page*).

> **Disclosure:** *YŪGEN — Beyond the Moon* is an original fictional concept release created for portfolio evaluation. It is **not** an actual production of The Moon Devs. Master artwork was generated with AI-assisted illustration, all 8 scene animations and the teaser were generated via **Google Flow (Omni 1.2 Flash, 16:9, 720p)** using visible watermarking as required by Flow, and the `0:48` instrumental score was synthesized procedurally in Python/NumPy.

## Experience & Architecture

Built as a continuous native-scroll cinematic journey requiring zero mandatory clicks or puzzles:

1. **01 · The Invitation** — Ambient looping AI-animated film shot (`01-invitation.mp4`, `5.88s`) of Sora walking down the moonlit valley path beneath the full moon.
2. **02 · The Midnight Station** — Scroll-scrubbed animated footage (`02-station.mp4`, `8.00s`) of *Tsukikage No. 09* steaming at the lantern-lit station.
3. **03 · The Traveller** — Scroll-scrubbed carriage interior (`03-carriage.mp4`, `8.00s`) with Sora beside the arched moonlit window.
4. **04A · Memory Sea** — Scroll-scrubbed submerged railway world (`04-underwater.mp4`, `6.00s`) with bioluminescent jellyfish & bubbles.
5. **04B · Forgotten Wishes** — Scroll-scrubbed twilight cherry blossom garden (`05-sakura.mp4`, `6.00s`) with drifting petals & lanterns.
6. **04C · Above the Sky** — Scroll-scrubbed aerial glide (`06-islands.mp4`, `6.00s`) over floating islands & stone viaducts.
7. **05 · Beyond the Moon** — Scroll-scrubbed celestial observatory climax (`07-observatory.mp4`, `8.00s`) beneath rotating armillary rings & full moon.
8. **06 · The Celestial Premiere** — Vertical theatrical poster (JPG download) + working HTML5 trailer player (`yugen-teaser-v2.mp4`, `48s` edited from all 8 real animated clips + original score).
9. **07 · Echoes of the Journey** — Rotating vinyl album sleeve, real **96-bar interactive seekable RMS waveform**, volume/mute, MP3 download, and **mutual audio exclusion** with the trailer player.
10. **08 · The Return** — Ambient looping golden-peach sunrise finale (`08-return.mp4`, `6.00s`), closing line, honest credits, share (Web Share API + clipboard fallback), and replay.

## Creative & Technical Decisions

- **Real Motion Over Fake Substitutes:** Every scene pairs its original painted WebP master artwork (instant poster / zero black flashes / reduced-motion fallback) with real **short-GOP H.264 MP4 footage** (`-g 6 -keyint_min 6 -sc_threshold 0 -an -movflags +faststart`) for responsive forward & reverse scrolling via `requestAnimationFrame`-throttled `currentTime` seeking tied to GSAP `ScrollTrigger`.
- **Single-Config Reusability:** A studio team can swap film title, tagline, synopsis, poster, trailer, soundtrack, credits, and video clips cleanly via:
  - `src/config/release.ts`
  - `src/config/cinematic.ts`
- **Performance & Accessibility:** Lazy preloading for offscreen clips, `playsInline` Safari/mobile compatibility, `prefers-reduced-motion` static poster fallback, mutual audio exclusion, focus-visible rings, and zero horizontal overflow down to `320px`.

## AI Tools Used

- **Google Flow (Omni 1.2 Flash):** 8 animated 720p `16:9` clips (`53.88s` total real footage; `168 / 800` Flow credits used).
- **Gemini Nano Banana:** Canonical reference sheets & painted WebP master plates.
- **Python (Pillow + NumPy):** WebP optimization, procedural D♭ major instrumental score (`yugen-score.mp3`), and 96-bin RMS waveform extraction.
- **FFmpeg:** Short-GOP scroll-scrub encoding and editing `yugen-teaser-v2.mp4`.

## Local Setup & Build

```bash
npm install
npm run dev
```

Production build:

```bash
npx tsc --noEmit && npm run build
```

## License

All concept text and source code © 2026 Tejas Sawant. Fictional demonstration project.
