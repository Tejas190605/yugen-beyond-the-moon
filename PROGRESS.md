# YŪGEN progress

Updated: 2026-12-26

## Final Release Status (Branch `cinematic-video-v3`)

- **All 8 real AI-animated clips** generated via Google Flow (**Omni 1.2 Flash**, `16:9`, `720p`, `168 / 800` credits used, **`632` remaining**), trimmed cleanly, and encoded as short-GOP scroll-scrubbing MP4s (`-g 6 -keyint_min 6 -sc_threshold 0 -an -movflags +faststart`).
- **Total real animated footage:** **`53.88s`** across all 8 scenes.
- **Official Concept Teaser (`yugen-teaser-v2.mp4`):** **`48.0s`**, **`13.93 MB`**, edited from all 8 real animated clips with crossfades synced to our procedural D♭ major score (`yugen-score.mp3`). Old slideshow `yugen-teaser.mp4` removed.
- **Build:** `tsc --noEmit && vite build` **PASS** (`0` errors; `index.js` `104.71 kB` gzip, `index.css` `7.07 kB` gzip).
- **Secret scan:** Clean (`0` exposed credentials).
- **GitHub:** Requires `gh auth refresh -h github.com` (keyring token expired for `Tejas190605`).
- **Vercel:** Deploying live via authenticated CLI (`tejas190605`).

## Clips (`C:\Yugen\public\assets\cinematic\`)
| File | Size | Duration | Mode |
| :--- | :---: | :---: | :---: |
| `01-invitation.mp4` | `2.26 MB` | `5.88s` | `idle-loop` |
| `02-station.mp4` | `2.90 MB` | `8.00s` | `scroll-scrub` |
| `03-carriage.mp4` | `2.90 MB` | `8.00s` | `scroll-scrub` |
| `04-underwater.mp4` | `2.79 MB` | `6.00s` | `scroll-scrub` |
| `05-sakura.mp4` | `2.96 MB` | `6.00s` | `scroll-scrub` |
| `06-islands.mp4` | `2.70 MB` | `6.00s` | `scroll-scrub` |
| `07-observatory.mp4` | `3.06 MB` | `8.00s` | `scroll-scrub` |
| `08-return.mp4` | `2.63 MB` | `6.00s` | `idle-loop` |

## Honest Limitations
- Google Flow visible watermark is enabled and required in this region.
- Clip 01 starts at `2.1s` (cleanly trimmed locally to remove initial turnaround-sheet morph).
- Native video clips are `16:9` (`1280×720`); mobile portrait frames them using tuned `object-position`.
- Chromium QA pass interrupted by overnight server restart; re-run post-deploy verification on live URL.
