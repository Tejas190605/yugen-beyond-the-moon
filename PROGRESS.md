# YŪGEN progress

Updated: 2026-12-25

## Current status

All **8 scenes** of **YŪGEN — Beyond the Moon (`幽玄`)** are now implemented and built cleanly in `C:\Yugen`:
- Canonical reference sheets (**Sora**, **Tsukikage No. 09**).
- **11 unique theatrical anime WebP plates** (`01`, `02`, `03`, `04A`, `04B`, `04C`, `05`, `06 cinema`, `06 poster`, `07 album`, `08 sunrise`) + downloadable `yugen-poster.jpg`.
- **48.0s Animated Concept Teaser MP4** (`yugen-teaser.mp4`, `1280×720`, H.264 `yuv420p`, AAC `160 kbps`, `+faststart`, `7.59 MB`).
- **48.0s Original Procedural Score MP3** (`yugen-score.mp3`, stereo `44100 Hz`, `160 kbps`, `938.8 KB`) + **96-bin real RMS waveform JSON** (`yugen-waveform.json`).
- Mutual audio exclusion between Scene 06 trailer player and Scene 07 soundtrack player.
- Open Graph / Twitter Card metadata in `index.html` and full project documentation in `README.md`.

## Generated & Optimized Assets (`C:\Yugen\public\assets\`)
| File | Dimensions / Specs | Size |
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
| `scenes/scene-06-cinema.webp` | `1600×900` | `195.1 KB` |
| `scenes/scene-06-poster.webp` | `900×1350` | `166.5 KB` |
| `scenes/yugen-poster.jpg` | `1200×1800` | `495.3 KB` |
| `scenes/scene-07-album.webp` | `1024×1024` | `143.8 KB` |
| `scenes/scene-08-sunrise.webp` | `1600×900` | `172.2 KB` |
| `video/yugen-teaser.mp4` | `1280×720 · 48s · H.264/AAC +faststart` | `7.59 MB` |
| `audio/yugen-score.mp3` | `44100 Hz · 160 kbps · 48s` | `938.8 KB` |
| `audio/yugen-waveform.json` | `96 RMS peaks` | — |

## Build Verification
- `npx tsc --noEmit && npm run build`: **PASS** (`0` errors; `index.js` `103.92 kB` gzip, `index.css` `7.01 kB` gzip).

## Known Honest Limitations
- No dedicated `9:16` mobile-cropped plates yet; narrow portrait phones frame the desktop `16:9` plates using tuned `object-position` values.
- Scene 03 carriage window moon is a crescent while Scenes 01 and 05 feature a full moon.
- Concept teaser is animated stills with crossfades & Ken Burns motion, honestly labeled as *Animated Concept Teaser*.
