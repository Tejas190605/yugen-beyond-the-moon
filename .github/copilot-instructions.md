# YŪGEN project rules

- Follow `CREATIVE_DIRECTION.md`, `CHARACTER_BIBLE.md`, `VISUAL_STORYBOARD.md`, `SCROLL_CHOREOGRAPHY.md`, and `ASSET_MANIFEST.md`.
- Keep native vertical scrolling, reversible GSAP ScrollTrigger motion, and reduced-motion support. Never require clicks to advance or autoplay media.
- Preserve Sora's and Tsukikage's canonical designs. Treat procedural SVG/CSS scenes as temporary compositions, not finished artwork; track missing art in `ASSETS_NEEDED.md`.
- Put release-specific content and asset URLs in `src/config/release.ts`. Keep later scenes out of scope until the current milestone is verified.
- Check `PROGRESS.md` before work, update it after verification, and run `npm run build` for code changes.
