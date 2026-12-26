> Historical planning document. See [production notes](PROGRESS.md) and [artwork edits](ARTWORK_EDITS.md) for the current seven-chapter implementation.

# YŪGEN — Beyond the Moon (`幽玄`)
## Visual Storyboard & Wireframes

8 continuous vertically scrolling scenes. Native scroll controls every transition — no clicks required from start to finish.

---

## Scene-by-Scene Storyboard

### 01 — The Invitation (`100svh` · Sticky Reveal)
- **Visual:** Enormous luminous full moon rising above a valley of dark-indigo railway tracks, drifting silver clouds, bioluminescent cyan reeds, and our young traveller standing in 3/4 back view holding a glowing brass lantern.
- **Typography:** Centered `YŪGEN` (`Cormorant Garamond`), subtitle `幽玄 · Beyond the Moon`, single whisper cue: *“Scroll to board.”*
- **Motion:** Moon scales gently (`1.0 → 1.08`), clouds drift laterally, title dissolves softly upward as tracks draw the eye toward the horizon.

### 02 — The Midnight Station (`140svh` · Door-Through Transition)
- **Visual:** Wooden rural railway platform overflowing with glowing paper lanterns and trailing midnight flowers. The vintage deep-indigo & gold phantom train glides in from the left; its warm carriage doors part on scroll.
- **Transition:** Passing *through* the open doorway (scaled foreground door frame occluding the viewport) seamlessly moves the visitor inside the carriage.

### 03 — The Traveller (`120svh` · Carriage Window Parallax)
- **Visual:** Warm wood-paneled interior with brass luggage racks, velvet seating, and our traveller seated beside the arched window. Through the glass, glowing landscapes rush past in parallax.
- **Copy:** Two short poetic lines only (*“A train that runs only beneath a full moon. Every window opens onto a memory left behind.”*).

### 04 — The Worlds Between (`300svh` · 3 Distinct Full-Bleed Worlds)
Three **completely unique** illustrated worlds connected by motivated transitions:
1. **04a · Underwater Memory Sea** (Turquoise `#0e7490` & `#7ef9ff`): Glassy railway gliding beneath luminous jellyfish and floating sunken memories. *Transition in:* Train plunges through rippling water surface.
2. **04b · Cherry Blossom Garden** (Violet `#2e1942` & `#f9c5d1`): Ancient stone torii & twilight lanterns surrounded by drifting sakura petals sweeping across the screen. *Transition in:* Bubbles transform into swirling rose petals.
3. **04c · Floating Cloud Islands** (Azure `#2b3b75` & `#ffe5b4`): Sky-archipelago linked by suspended viaducts above golden-lit clouds. *Transition in:* Petals lift upward into silver cumulus clouds.

### 05 — Beyond the Moon (`120svh` · Emotional Climax)
- **Visual:** Grand circular celestial observatory perched above the clouds, brass telescope aimed at an astronomical moon ring, stars curving gently across the dome.
- **Copy:** *“The farther she travelled from the sky she knew, the brighter the light of home became.”*

### 06 — The Premiere (`auto` · Working Trailer & Poster)
- **Visual:** Clean theatrical presentation — vertical original **Poster Artwork** beside an embedded **working HTML5 MP4 trailer player** (play/pause, seek, mute, fullscreen, elapsed/duration, keyboard accessible).
- **Info:** Concise fictional film details (Runtime, Year, Genre, Language, Honest Concept Notice) + Share/Copy Link & Download Poster.

### 07 — The Soundtrack (`auto` · Optional Audio Player)
- **Visual:** Minimal rose-amber listening spread with rotating square **Album Artwork**, play/pause, interactive seek bar, and genuine RMS waveform derived from the actual original audio track.

### 08 — The Return (`100svh` · Golden Sunrise & Credits)
- **Visual:** Warm golden-peach sunrise over the home hill & railway curve — the train disappearing peacefully into morning mist while warm ink typography fades in.
- **Content:** Honest **Credits** (Tejas Sawant, AI-assisted concept artwork & procedural audio disclosure), **Replay from Top**, and discreet **Studio Editor** link.

---

## Desktop (`1440×900`) & Mobile (`390×844`) Layout Notes

```text
DESKTOP (1440px)                          MOBILE (390px)
┌──────────────────────────────────┐      ┌──────────────────┐
│ YŪGEN · 幽玄          [SOUND] │ │      │ YŪGEN   [SOUND]  │
│                               │ │      │                  │
│     ( Full-Bleed Scene )      │ │      │ (Portrait Crop   │
│                               │ │      │  centered on     │
│        "Poetic line"          │ │      │  character/moon) │
│                               │ │      │                  │
│   06: [Poster] [ 16:9 Trailer ]  │      │ [ 16:9 Trailer ] │
│   08: Warm Sunrise + Credits  │ │      │ [ Poster ]       │
└──────────────────────────────────┘      └──────────────────┘
```

- **Mobile rule:** Zero heavy scroll-pinning on touchscreens where iOS Safari rubber-banding causes jitter; keep native fluid scroll with subtle GPU-only parallax (`transform`, `opacity`).
- **Character safety:** Every scene specifies `object-position` focal anchors so the traveller's face is never cropped or covered by typography.
