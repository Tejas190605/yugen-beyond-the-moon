> Historical planning document. See [production notes](PROGRESS.md) and [artwork edits](ARTWORK_EDITS.md) for the current seven-chapter implementation.

# YŪGEN — Beyond the Moon (`幽玄`)
## Complete Asset Generation Manifest

**Status:** Complete — all **11 unique artwork plates**, **2 canonical reference sheets**, **48s Animated Concept Teaser MP4**, and **48s Original Score MP3 + RMS waveform** are generated, optimized, and integrated in `C:\Yugen\public\assets\`.

All generated images are **text-free** (`no embedded titles, watermarks, logos, or UI`). Programmatic typography is rendered in HTML/CSS.

---

## 1. Artwork & Reference Sheets

| # | Filename | Size | Dimensions | Status |
| :-: | :--- | :---: | :---: | :---: |
| R1 | `references/ref-sora-sheet.webp` | `59.8 KB` | `1344×756` | Done |
| R2 | `references/ref-train-sheet.webp` | `99.9 KB` | `1344×756` | Done |
| 01 | `scenes/scene-01-invitation.webp` | `130.5 KB` | `1600×900` | Done |
| 02 | `scenes/scene-02-station.webp` | `190.2 KB` | `1600×900` | Done |
| 03 | `scenes/scene-03-carriage.webp` | `151.4 KB` | `1600×900` | Done |
| 04A | `scenes/scene-04a-underwater.webp` | `170.3 KB` | `1600×900` | Done |
| 04B | `scenes/scene-04b-sakura.webp` | `231.1 KB` | `1600×900` | Done |
| 04C | `scenes/scene-04c-islands.webp` | `198.8 KB` | `1600×900` | Done |
| 05 | `scenes/scene-05-observatory.webp` | `133.5 KB` | `1600×900` | Done |
| 06A | `scenes/scene-06-cinema.webp` | `195.1 KB` | `1600×900` | Done |
| 06B | `scenes/scene-06-poster.webp` | `166.5 KB` | `900×1350` | Done |
| 06C | `scenes/yugen-poster.jpg` (download) | `495.3 KB` | `1200×1800` | Done |
| 07 | `scenes/scene-07-album.webp` | `143.8 KB` | `1024×1024` | Done |
| 08 | `scenes/scene-08-sunrise.webp` | `172.2 KB` | `1600×900` | Done |

---

## 2. Procedural & Media Assets

| Asset | Specs | Method | Status |
| :--- | :--- | :--- | :---: |
| `video/yugen-teaser.mp4` | `48.0s · 1280×720 · 7.59 MB · H.264 yuv420p / AAC 160k +faststart` | Local FFmpeg pan/zoom + crossfades across 8 scenes + original score | Done |
| `audio/yugen-score.mp3` | `48.0s · 44100 Hz · 160 kbps · 938.8 KB` | Local Python/NumPy D♭ major instrumental | Done |
| `audio/yugen-waveform.json` | `96 real RMS amplitude peaks` | Extracted directly from score WAV | Done |
| Canvas particles | Bubbles (`04A`), sakura petals (`04B`), mist (`04C`), golden motes (`07`) | Offscreen-paused `IntersectionObserver`, reduced-motion aware | Done |
