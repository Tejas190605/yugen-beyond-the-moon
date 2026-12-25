# YŪGEN — Beyond the Moon (`幽玄`)
## Complete Asset Generation Manifest

**Golden Rule:** Every major environment has **unique original artwork**. Zero lazy recolouring, zero repeating the same interior/hero plate across unrelated scenes. All generated images are **text-free** (`no embedded titles, watermarks, logos, or UI`).

---

## 1. Required AI-Generated Artwork (11 Unique Plates + 2 Reference Sheets)

| # | Filename | Ratio / Target Size | Role & Scene | Priority |
| :-: | :--- | :---: | :--- | :---: |
| R1 | `ref-sora-sheet.webp` | 16:9 · `1344×756` | Master character turnaround (front/3-4/back, lantern, scarf) | **P0 FIRST** |
| R2 | `ref-train-sheet.webp` | 16:9 · `1344×756` | Master *Tsukikage* phantom train exterior & interior ref | **P0 FIRST** |
| 01 | `scene-01-invitation.webp` | 16:9 · `1600×900` | Giant full moon, valley railway, cyan reeds, Sora w/ lantern | **P0** |
| 02 | `scene-02-station.webp` | 16:9 · `1600×900` | Lantern-lit wooden midnight station, flowers, train arriving | **P0** |
| 03 | `scene-03-carriage.webp` | 16:9 · `1600×900` | Inside warm walnut carriage, Sora seated by arched window | **P0** |
| 04 | `scene-04a-underwater.webp` | 16:9 · `1600×900` | Turquoise underwater memory sea, glowing jellyfish, sunken rails | **P0** |
| 05 | `scene-04b-sakura.webp` | 16:9 · `1600×900` | Twilight violet cherry blossom garden, stone torii, lanterns | **P0** |
| 06 | `scene-04c-islands.webp` | 16:9 · `1600×900` | Floating cloud islands, sky viaducts, amber clouds | **P0** |
| 07 | `scene-05-observatory.webp` | 16:9 · `1600×900` | Celestial glass observatory above clouds, brass telescope & moon | **P0** |
| 08 | `scene-06-poster.webp` | 2:3 · `900×1350` | Official theatrical vertical poster (text-free composition) | **P0** |
| 09 | `scene-07-album.webp` | 1:1 · `1024×1024` | Square soundtrack album art (moon, lantern, floating petals) | **P1** |
| 10 | `scene-08-sunrise.webp` | 16:9 · `1600×900` | Warm golden-peach sunrise over home hill & departing train | **P0** |

*Fallback honesty rule:* If image-generation quota temporarily blocks any plate (`HTTP 429`), pause and deliver exact generation prompts to the user rather than recycling another scene's artwork.

---

## 2. Procedural / Browser-Native Assets (Zero Image-Gen Quota)

| Layer / Asset | Method | Where Used |
| :--- | :--- | :--- |
| Drifting silver clouds & mist | CSS radial gradients + GPU `translateX` | Scenes 01, 02, 04c |
| Falling sakura petals & bubbles | Lightweight HTML5 `<canvas>` particles | Scenes 04a → 04b → 04c |
| Twinkling starfield & shooting star | Lightweight HTML5 `<canvas>` | Scenes 01, 05 |
| Carriage door occlusion frame | Crisp SVG/CSS double sliding walnut doors | Transition 02 → 03 |
| Film grain texture | Lightweight inline SVG noise (`opacity: 0.035`) | Global |
| **Concept Teaser MP4** (`~30s`) | Local **FFmpeg** pan/crossfade of Plates `01–10` + original audio (honestly labeled *Animated Concept Teaser*, H.264 `yuv420p` AAC `+faststart`, `< 10 MB`) | Scene 06 |
| **Original Soundtrack MP3** (`~45s`) | Local **Python/NumPy** warm ambient piano/pad/chime synthesis + real RMS waveform JSON | Scene 07 & optional ambient |

---

## 3. Optimisation Targets
- WebP quality `82–86`, target **`< 220 KB`** per 16:9 plate (`loading="eager"` for Scene 01 only, `loading="lazy"` + `decoding="async"` for Scenes 02–08).
- Total initial payload before scrolling (HTML + JS + CSS + Scene 01): **`< 400 KB`**.
- Never store binary assets in `localStorage`.
