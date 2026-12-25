# Cinematic Video Assets Directory

Place externally generated animated footage (Google Flow / Omni Flash 1.2 / Veo) in this directory using the exact filenames listed in `../../CINEMATIC_VIDEO_PROMPTS.md`.

## Recommended Scroll-Scrub Encoding (Short-GOP MP4)

After downloading each generated clip, re-encode silently with a dense keyframe interval (`-g 6`) so forward and reverse scrolling stays responsive on desktop and mobile:

```bash
ffmpeg -y -i input.mp4 \
  -vf "scale=1280:-2" \
  -c:v libx264 -preset medium -crf 24 -pix_fmt yuv420p \
  -g 6 -keyint_min 6 -sc_threshold 0 \
  -an -movflags +faststart \
  output.mp4
```

Then flip `enabled: true` for that clip inside `src/config/cinematic.ts`.

All 15 clips are currently **planned / pending external generation**. Until a clip is placed here and enabled, the website automatically renders its original high-resolution WebP master artwork as the fallback.
