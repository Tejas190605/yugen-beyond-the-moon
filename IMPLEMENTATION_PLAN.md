> Historical planning document. See [production notes](PROGRESS.md) and [artwork edits](ARTWORK_EDITS.md) for the current seven-chapter implementation.

# YŪGEN — Beyond the Moon (`幽玄`)
## Implementation Plan & MVP Scope

**Project Location:** `C:\Yugen` (brand-new isolated repo; `C:\LunarFrame` completely preserved!)  
**Stack:** React 18 · TypeScript 5 · Vite 5 · GSAP ScrollTrigger · HTML5 Canvas 2D · Web Audio / MP3 · Local FFmpeg & Python/NumPy media tools.

---

## 1. Realistic Phased Rollout

### Phase 1 — Planning *(Complete)*
- All 6 planning documents are complete (`CREATIVE_DIRECTION.md`, `VISUAL_STORYBOARD.md`, `CHARACTER_BIBLE.md`, `ASSET_MANIFEST.md`, `SCROLL_CHOREOGRAPHY.md`, `IMPLEMENTATION_PLAN.md`).
- The first application prototype now contains the React/Vite/TypeScript foundation and native-scroll scenes for the invitation, station, and carriage.
- Scene plates and media are still absent; see `ASSETS_NEEDED.md` and `PROGRESS.md`.

### Phase 2 — Asset Generation & Media Pipeline
1. Generate `ref-sora-sheet.webp` & `ref-train-sheet.webp` first to lock visual identity.
2. Generate Scenes `01`, `02`, `03`, `04a`, `04b`, `04c`, `05`, `06` (poster), `07` (album), `08` (sunrise) — **10 unique plates total**, zero lazy reuse.
3. Optimise all plates locally to WebP (`< 220 KB` each) using Python/Pillow.
4. Synthesize original `~45s` ambient soundtrack (`yugen-score.mp3` + real RMS `yugen-waveform.json`) with Python/NumPy.
5. Render `~30s` H.264 `yuv420p` AAC `+faststart` concept teaser (`yugen-teaser.mp4`, `< 10 MB`) with FFmpeg.

### Phase 3 — Core Scroll-Driven Film Experience (MVP)
- Scaffold clean React + Vite + TS app in `C:\Yugen`.
- Build all 8 continuous scrolling scenes (`src/scenes/YugenExperience.tsx`) using `gsap` + `ScrollTrigger` and the motivated transitions from `SCROLL_CHOREOGRAPHY.md`.
- Integrate working **HTML5 Trailer Player** (play/pause, seek, mute, fullscreen, keyboard access, mobile `playsInline`) and **Soundtrack Player** (real RMS waveform, seek, rotating album art, mutual audio pause).
- Integrate honest **Credits**, **Replay**, and discreet **Studio Editor** link.

### Phase 4 — Optional Lightweight Studio Editor
- Clean slide-over `ReleaseConfig` editor allowing The Moon Devs team to swap film title, tagline, poster, trailer URL, soundtrack, credits, and links with live preview + `localStorage` draft + JSON import/export.

### Phase 5 — Verification & Deployment
- TypeScript check & production build.
- Scroll-only end-to-end Chromium QA at `1440×900` and `390×844` (plus reverse scroll, reduced motion, media playback verification, screenshot capture of every scene).
- Deploy cleanly to Vercel free tier once visually approved.

---

## 2. Potential Risks & Mitigations

| Risk | Mitigation |
| :--- | :--- |
| Image-gen rate limit (`HTTP 429`) | Generate reference sheets + P0 plates in small batches; pause and provide exact prompts if rate-limited instead of faking with reused art. |
| Character inconsistency across scenes | Always include the exact markers from `CHARACTER_BIBLE.md` and pass reference sheet when supported. |
| Mobile scroll jitter / cropping | Avoid heavy scroll-pinning below `768px`; define per-scene `object-position` anchors protecting Sora's face and the moon. |
| Large media slowing initial load | Eager-load Scene 01 only; lazy-load Scenes 02–08, poster, audio, and video metadata (`preload="metadata"`). |
