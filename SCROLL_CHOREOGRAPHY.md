> Historical planning document. See [production notes](PROGRESS.md) and [artwork edits](ARTWORK_EDITS.md) for the current seven-chapter implementation.

# YŪGEN — Beyond the Moon (`幽玄`)
## Scroll Choreography & Motion System

**Philosophy:** Native browser vertical scrolling drives every transition seamlessly. Zero scroll hijacking, zero forced snap locks, zero mandatory clicks, full `prefers-reduced-motion` fallback.

---

## 1. Engine & Performance Rules
- **Library:** `gsap` + `ScrollTrigger` (GPU-only `transform`, `opacity`, `clip-path`).
- **Mobile safety:** No heavy long `pin: true` sequences on viewports `< 768px` (prevents iOS Safari jumpiness).
- **Reduced motion:** When `prefers-reduced-motion: reduce` is active, disable scrub parallax and particle loops while keeping clean static full-bleed compositions.
- **No hidden content trap:** Reveal animations trigger at `start: 'top 92%'` with `toggleActions: 'play none none none'` so content can never get stuck invisible at `opacity: 0`.

---

## 2. Motivated Scene Transitions

| Transition | Scroll Span | Visual Mechanism |
| :--- | :---: | :--- |
| **01 → 02** (*Valley to Station*) | `100svh` | Moon scales softly (`1.0 → 1.08`), foreground reeds part left/right, title fades upward, lantern gold warms the bottom gradient into the station. |
| **02 → 03** (*Entering the Train*) | `120svh` | SVG/CSS **sliding carriage doors** widen outward from center (`scaleX` / `translateX`) revealing the warm interior carriage plate behind them. |
| **03 → 04a** (*Through the Window*) | `100svh` | Camera leans gently into the arched carriage window frame while turquoise water ripples sweep across the foreground. |
| **04a → 04b** (*Bubbles to Petals*) | `100svh` | Canvas bioluminescent bubbles drift upward and crossfade into swirling rose-gold sakura petals over the twilight violet garden. |
| **04b → 04c** (*Petals to Clouds*) | `100svh` | Petals brighten to pale amber as camera glides upward into the floating cloud islands above the sky viaducts. |
| **04c → 05** (*Above the Clouds*) | `100svh` | Deepening indigo gradient opens up onto the domed celestial observatory and sweeping starfield canvas. |
| **05 → 06** (*Curtain to Premiere*) | `60svh` | Observatory stars softly settle into warm dusk velvet framing the Poster + working MP4 Trailer player. |
| **06 → 07** (*Screen to Score*) | `50svh` | Gentle vertical fade into the rose-amber listening spread with rotating square album art. |
| **07 → 08** (*Dawn Return*) | `100svh` | Warm golden sunrise wash lifts from the bottom horizon as ink typography fades in peacefully over morning mist. |

---

## 3. Continuous Subtle Atmospheric Motion
- **Scene 01:** Gentle moon halo pulse (`8s`), slow cloud drift (`36s`).
- **Scene 02:** Warm lantern flicker (`3.2s` randomized ease).
- **Scene 03:** Soft parallax scenery gliding outside the carriage window.
- **Scene 04:** Canvas particles swap smoothly between **bubbles**, **sakura petals**, and **sunlit cloud motes** based on active scene (pauses automatically when offscreen).
- **Scene 07:** Vinyl/album artwork rotates gently only while audio is actively playing.
