# YŪGEN — Phase A/B Asset Generation Handoff

Generate these assets in order: both reference sheets first, then the three environment backplates, then their aligned foreground and transition layers. Every image must be original, painterly 2D theatrical anime art with luminous atmosphere, fine environmental detail, clear foreground/midground/background depth, and restrained film grain. Do not imitate a named artist, studio, franchise, or existing artwork. No generic vector art, plastic 3D, excessive darkness, text, lettering, logos, watermarks, UI, or baked-in titles.

## Deliverables and paths

**Total: 30 image files** — 2 master references, 6 opaque environment/window-view plates, and 22 scene layers (20 transparent PNGs and 2 opaque window-view WebPs). Mobile variants are separate, intentionally recomposed images, not desktop crops.

### Master reference sheets — generate these first

| File | Canvas | Reference use |
|---|---:|---|
| `public/assets/references/ref-sora-sheet.webp` | 1344×756, 16:9 | Canonical Sora design reference for both Sora layers. |
| `public/assets/references/ref-train-sheet.webp` | 1344×756, 16:9 | Canonical train/interior/door reference for the train, doorway, carriage, and window assets. |

### Scene environment plates — existing code consumes these paths

These are background plates. Their matching desktop/mobile values belong in `release.scenes.invitation`, `release.scenes.station`, and `release.scenes.carriage`; `Plate` selects the mobile file at 767px and below.

| File | Canvas | Safe composition and contents |
|---|---:|---|
| `public/assets/scenes/scene-01-invitation.webp` | 1600×900, 16:9 | Complete meadow environment, moon, valley, railway, distant station, and mist. Keep the lower-left Sora zone and near reeds clear for separate layers. Title-safe area: x 6–46%, y 16–44%; detailed but low-contrast, not empty. |
| `public/assets/scenes/scene-01-invitation-mobile.webp` | 1080×1920, 9:16 | Recompose for mobile: title-safe x 5–95%, y 7–28%; full moon in upper-right/middle; railway vanishing point x 52%, y 52%; keep lower center clear for Sora and both lower corners clear for reeds. |
| `public/assets/scenes/scene-02-station.webp` | 1600×900, 16:9 | Full richly detailed station/platform/track environment, without train or doorway layers. Keep track vanishing point x 54%, y 61%; central doorway zone clear at x 50%, y 61%. No large text-safe void. |
| `public/assets/scenes/scene-02-station-mobile.webp` | 1080×1920, 9:16 | Recompose vertically: station roof and lanterns in upper third, track vanishing point x 52%, y 52%; keep x 50%, y 59% clear for the train doorway. Preserve detailed platform edges on both sides. |
| `public/assets/scenes/scene-03-carriage.webp` | 1600×900, 16:9 | Walnut-and-brass carriage interior, plum velvet seat, warm globe lamps, and an empty arched window aperture on the right. No Sora, window scenery, or separate frame layer. Keep copy-safe x 6–48%, y 76–94%; no empty black areas. |
| `public/assets/scenes/scene-03-carriage-mobile.webp` | 1080×1920, 9:16 | Recompose as a portrait carriage: visible walnut interior and seat; empty arched window aperture at x 25–96%, y 10–57%; keep Sora zone at x 55–90%, y 47–86%; keep copy-safe x 5–95%, y 84–96%. |

### Separate scene layers

All PNG layers use a full-canvas transparent RGBA canvas matching that scene's plate exactly: 1600×900 desktop or 1080×1920 mobile. Preserve object scale, camera, lighting, perspective, and pixel position against the supplied plate. Do not trim to the object bounds. Transparent pixels must be real alpha, not a checkerboard or a flat color.

| File(s) | Canvas | Alpha | Purpose |
|---|---:|:---:|---|
| `public/assets/layers/scene-01/scene-01-sora-standing.png`, `scene-01-sora-standing-mobile.png` | 1600×900 / 1080×1920 | Yes | Full-body Sora from behind/three-quarter back, lantern visible. |
| `public/assets/layers/scene-01/scene-01-reeds-left.png`, `scene-01-reeds-left-mobile.png` | 1600×900 / 1080×1920 | Yes | Near-camera left reeds; independent layer for the opening reveal. |
| `public/assets/layers/scene-01/scene-01-reeds-right.png`, `scene-01-reeds-right-mobile.png` | 1600×900 / 1080×1920 | Yes | Near-camera right reeds; mirrors depth, not a flipped copy of the left. |
| `public/assets/layers/scene-02/scene-02-train-arrival.png`, `scene-02-train-arrival-mobile.png` | 1600×900 / 1080×1920 | Yes | Tsukikage exterior, wheels and all; arrives from the left. |
| `public/assets/layers/scene-02/scene-02-door-frame.png`, `scene-02-door-frame-mobile.png` | 1600×900 / 1080×1920 | Yes | Fixed brass/walnut outer doorway frame, centered to the train's door. |
| `public/assets/layers/scene-02/scene-02-door-left.png`, `scene-02-door-left-mobile.png` | 1600×900 / 1080×1920 | Yes | Left sliding wood-and-glass door leaf only. |
| `public/assets/layers/scene-02/scene-02-door-right.png`, `scene-02-door-right-mobile.png` | 1600×900 / 1080×1920 | Yes | Right sliding wood-and-glass door leaf only. |
| `public/assets/layers/scene-03/scene-03-sora-seated.png`, `scene-03-sora-seated-mobile.png` | 1600×900 / 1080×1920 | Yes | Seated Sora with lantern, at the right side of the carriage. |
| `public/assets/layers/scene-03/scene-03-window-view-far.webp`, `scene-03-window-view-far-mobile.webp` | 1600×900 / 1080×1920 | No | Distant moonlit sky and hills visible only inside the arched-window mask. |
| `public/assets/layers/scene-03/scene-03-window-view-near.png`, `scene-03-window-view-near-mobile.png` | 1600×900 / 1080×1920 | Yes | Near rails, poles, and occasional lights, on a separate parallax layer. |
| `public/assets/layers/scene-03/scene-03-window-frame.png`, `scene-03-window-frame-mobile.png` | 1600×900 / 1080×1920 | Yes | Foreground brass/walnut arched frame and restrained reflections; keep the glass opening transparent. |

The opaque window-view layer is clipped to the aperture; all pixels outside that view are discarded by the window mask at integration. Every other listed layer needs transparency. Do not add alpha to opaque environment plates or the reference sheets.

## Reference attachments and alignment rules

| Generate | Attach as visual references |
|---|---|
| Sora sheet | None. Create this canonical source first. |
| Train sheet | None. Create this canonical source second. |
| Scene 01 backplate | None; it contains no character or train. |
| Scene 01 Sora | `ref-sora-sheet.webp` and matching Scene 01 desktop/mobile backplate. |
| Scene 01 reeds | Matching Scene 01 desktop/mobile backplate. |
| Scene 02 station backplate | None; no train or character in this plate. |
| Scene 02 train | `ref-train-sheet.webp`, matching station plate, and the matching train doorway position. |
| Scene 02 frame/door leaves | `ref-train-sheet.webp`, matching station plate, and matching train layer. Generate left and right leaves as separate outputs. |
| Scene 03 carriage backplate | `ref-train-sheet.webp`; no character in the plate. |
| Scene 03 Sora | Both master sheets, matching carriage plate, and the matching window/seat positions. |
| Scene 03 window layers | `ref-train-sheet.webp`, matching carriage plate, and matching mobile or desktop window frame. |

**Scene 01 → 02:** Keep the track vanishing point at desktop x 54%, y 61% in both plates; use x 52%, y 52% on both mobile plates. Rail direction and perspective must continue into the station instead of jumping sideways. Carry cool indigo moonlight forward; the first station lanterns introduce the warm gold.

**Scene 02 → 03:** The train doorway is centered at desktop x 50%, y 61% and mobile x 50%, y 59%. Its frame, both door leaves, and train layer must share one full-canvas alignment. Through the opening, shift from warm amber to walnut interior light without changing camera height or horizon. Scene 03 should feel like the camera has just crossed that threshold: no second closed doorway, no visible exterior train body, and no sudden perspective reversal.

**Window continuity:** In Scene 03, align the view, frame, and window opening across the same canvas. Desktop window center x 78%, y 43%; mobile center x 61%, y 34%. Put the distant moon in the upper-right portion of the aperture. Near rails/poles move across the lower half of the aperture; the far hills remain behind them. Preserve the warmer lantern in Sora's hand as the color link to Scenes 01–02.

**Character continuity:** Use the same Sora sheet for every Sora image. Do not change hair length/color, left-side hairpin, coat, scarf, satchel, lantern shape, face, or age. Her lantern is always the same octagonal brass lantern with warm amber light. Keep her full silhouette and face clear of the title-safe and copy-safe regions.

## Copy-ready generation prompts

Generate each named file once. For desktop/mobile pairs, use the corresponding prompt and output dimensions; never resize or crop one composition into the other. For alpha outputs, request a full-canvas transparent PNG and verify the alpha channel before saving.

### 1. Sora master character reference

**Save as** `public/assets/references/ref-sora-sheet.webp` · **1344×756 (16:9)** · no mobile variant.

```text
Create one original theatrical-anime character reference sheet, landscape 16:9, with exactly three full-body views of the same calm, quietly hopeful young woman, age 20: front, three-quarter, and back. Preserve identical face, proportions, and costume in every view: warm dark-chestnut bob just past the jaw, amber-hazel eyes, one slender gold hairpin on her left, long midnight-teal wool coat (#1c3b4a) with brass buttons and muted cream lining, rose-ivory knitted scarf (#e8d4d1), worn saddle-brown cross-body satchel with a visible crescent clasp, dark ankle boots. Show her small octagonal brass lantern with warm amber glass (#f4b860) clearly in the front/three-quarter view. Elegant natural proportions, expressive subtle face, richly painted anime-film finish, clean neutral warm-gray studio backdrop, soft even light. No extra people, no chibi proportions, no text, labels, logos, watermark, UI, or copied existing character.
```

### 2. Tsukikage master train reference

**Save as** `public/assets/references/ref-train-sheet.webp` · **1344×756 (16:9)** · no mobile variant.

```text
Create one original theatrical-anime train design reference sheet, landscape 16:9, showing the same graceful vintage Japanese sleeper express in two clearly separated views: a long three-quarter exterior and a warm carriage interior. Exterior: lacquered midnight-indigo body (#131d3a), antique-gold pinstriping, brass-framed arched amber windows, crescent-shaped headlamp, believable wheels and connected coaches. Interior: polished walnut, deep plum-burgundy velvet (#4b2c3d), brass luggage racks, frosted-glass globe lamps, and double sliding walnut/glass doors with fine gold moon-phase etching. Match proportions, window spacing, gold trim, and door geometry between views. Refined painterly anime production-design art, readable neutral backdrop, no station, characters, text, numerals, logos, watermark, UI, or recognizable real-world train branding.
```

### 3. Scene 01 — moonlit meadow backplate

**Save:** `scene-01-invitation.webp` · **1600×900 (16:9)** and `scene-01-invitation-mobile.webp` · **1080×1920 (9:16)**.

**Desktop prompt**
```text
Original hand-painted theatrical-anime environment plate, wide 16:9 at 1600×900. A luminous full moon over a detailed midnight meadow, layered indigo mountain valley, distant Japanese rural station, elegant railway tracks converging precisely at x54%, y61%, drifting silver mist, nuanced cyan reeds only in the distant midground, and luminous but not harsh moonlight. Place the moon upper-right; keep x6–46%, y16–44% detailed but low-contrast for later HTML title. Keep lower-left foreground open for a separately layered full-body traveller and both bottom corners open for separate near reeds. Rich brush detail and depth throughout, balanced exposure, original anime background painting. No Sora, foreground reeds, train, text, typography, logo, watermark, UI, flat vector art, or blank black areas.
```

**Mobile prompt**
```text
Recompose the same original moonlit meadow as a portrait 9:16 environment plate, 1080×1920; do not crop the desktop image. Retain the same moonlit indigo mountains, distant station, and railway. Place the moon upper-right around x72%, y35%; tracks converge at x52%, y52% and lead down through the foreground. Keep the title-safe upper region x5–95%, y7–28% softly detailed, not empty. Leave lower-center space for a separate full-body Sora layer and lower corners for separate transparent reeds. Painterly cinematic anime lighting, visible environmental detail, no Sora, foreground reeds, train, text, logo, watermark, UI, vector shapes, or excessive darkness.
```

### 4. Scene 01 — Sora standing layer

**Save:** `scene-01-sora-standing.png` and `scene-01-sora-standing-mobile.png` in `public/assets/layers/scene-01/`; full-canvas transparent PNGs.

**Desktop prompt** — attach Sora sheet and desktop meadow plate.
```text
From the attached canonical Sora sheet, render the exact same woman as a full-body transparent RGBA foreground layer on a 1600×900 canvas. Three-quarter back view, calm posture, scarf and coat hem gently lifted by meadow wind; keep the left hairpin/clasp consistent and the octagonal amber brass lantern unmistakable. Match the attached plate's moon direction, perspective, and light; place her in the lower-left third with boots inside frame, lantern visible, no overlap with the upper-left title-safe region. Only Sora and her lantern glow; preserve natural soft alpha edges. No environment, ground plane, cast shadow beyond a subtle transparent contact shadow, text, labels, or checkerboard.
```

**Mobile prompt** — attach Sora sheet and mobile meadow plate.
```text
Create the matching full-body Sora as a transparent RGBA layer on a 1080×1920 canvas, composed specifically for the attached portrait meadow. Same identity and costume as the reference; three-quarter back view, complete boots and octagonal lantern visible. Position her lower-center, approximately x52%, y73%, within y57–96%; do not cover the moon or title-safe upper region. Match the mobile plate's light and scale. Only Sora and subtle transparent lantern glow; no scenery, typography, checkerboard, or opaque background.
```

### 5. Scene 01 — left foreground reeds

**Save:** `scene-01-reeds-left.png` and `scene-01-reeds-left-mobile.png` in `public/assets/layers/scene-01/`; transparent RGBA.

**Desktop prompt** — attach desktop meadow plate.
```text
Paint only the near-camera left foreground reeds for the attached 1600×900 meadow plate. Full-canvas transparent RGBA layer; tall richly observed cyan/blue-green meadow grasses enter from the left and lower-left edges, with varied fine blades and a few dew-lit tips. Keep their mass in the leftmost 0–24% and bottom 0–42%, leaving Sora, lantern, track vanishing point, and title clear. Match the plate's moonlit direction and perspective; natural painterly anime environment art, not vector line art. No background, ground rectangle, text, checkerboard, or mirrored right-side composition.
```

**Mobile prompt** — attach mobile meadow plate.
```text
Paint only the near-camera left reeds for the attached 1080×1920 meadow. Full-canvas transparent RGBA; vertical grasses enter from left and bottom edges, with the densest blades in x0–24%, y62–100%. Keep the center Sora silhouette, lantern, and converging rails unobscured. Match the mobile plate lighting and depth; detailed painterly anime foliage, varied scale, delicate luminous edges. No opaque background, text, checkerboard, or right-side reeds.
```

### 6. Scene 01 — right foreground reeds

**Save:** `scene-01-reeds-right.png` and `scene-01-reeds-right-mobile.png` in `public/assets/layers/scene-01/`; transparent RGBA.

**Desktop prompt** — attach desktop meadow plate.
```text
Paint only the near-camera right foreground reeds for the attached 1600×900 meadow plate. Full-canvas transparent RGBA layer; richly detailed moonlit blue-green grasses enter from the right and lower-right edges, concentrated in x76–100%, y60–100%. Leave the moon, track vanishing point, lantern, and center clear. Match the plate perspective and luminous brushwork; use a distinct natural arrangement, not a horizontal flip of the left layer. No background, text, watermark, or checkerboard.
```

**Mobile prompt** — attach mobile meadow plate.
```text
Paint only the near-camera right reeds for the attached 1080×1920 meadow. Full-canvas transparent RGBA; varied tall grasses enter from the right and bottom edges, concentrated in x78–100%, y62–100%. Do not obscure Sora, lantern, or rails. Match mobile perspective and moonlight, with detailed painterly blades and luminous tips; create an original arrangement, not a flipped desktop or left-side layer. No opaque background, text, or checkerboard.
```

### 7. Scene 02 — midnight station backplate

**Save:** `scene-02-station.webp` · **1600×900** and `scene-02-station-mobile.webp` · **1080×1920**.

**Desktop prompt**
```text
Original richly painted theatrical-anime environment, wide 16:9, 1600×900. A remote Japanese rural railway station at midnight: layered timber architecture, tiled eaves, warm paper lanterns, wet wooden platform and reflective steel rails, trailing midnight flowers, distant indigo hills and luminous low mist. Rails converge at exactly x54%, y61%, matching the attached Scene 01 meadow perspective. Keep the central x50%, y61% train-door zone free of posts and lanterns. Richly detailed from foreground through background, balanced indigo with warm gold, no train, people, doorway overlay, text, logo, watermark, UI, vector geometry, or large empty dark areas.
```

**Mobile prompt**
```text
Recompose the same distinct lantern-lit timber railway station as a 1080×1920 portrait environment; do not crop the desktop art. Build visible roof/eaves in the upper third, platform depth and reflective rails through the lower half, with rails converging at x52%, y52% to match the mobile meadow. Keep x50%, y59% unobstructed for the separate train doorway. Warm lanterns frame rather than cover that zone; richly detailed wood, mist and wet reflections, luminous indigo/gold anime film painting. No train, characters, text, logo, watermark, UI, empty black areas, or vector style.
```

### 8. Scene 02 — train arrival layer

**Save:** `scene-02-train-arrival.png` and `scene-02-train-arrival-mobile.png` in `public/assets/layers/scene-02/`; transparent RGBA.

**Desktop prompt** — attach train sheet and desktop station plate.
```text
Render the canonical No. 09 Tsukikage from the attached train sheet as a full-canvas 1600×900 transparent RGBA layer aligned to the attached station plate. Long lacquered midnight-indigo sleeper coaches arrive from the left, in a readable three-quarter side view; antique brass trim, warm arched windows, correct wheels, crescent headlamp. Place the carriage doorway exactly at x50%, y61% so the supplied frame and door leaves fit it. Train fills the lower-middle band without covering station roof or track vanishing point. Original painterly anime, consistent perspective/light; no background, smoke slab, text, number, logo, watermark, or checkerboard.
```

**Mobile prompt** — attach train sheet and mobile station plate.
```text
Recompose the same canonical Tsukikage as a portrait 1080×1920 full-canvas transparent RGBA layer, aligned to the attached mobile station plate. Let the indigo coaches enter from the left/lower third; retain readable windows and wheels. Center the doorway at x50%, y59% exactly. Preserve enough train silhouette to read on a narrow screen; keep the station roof and converging rails clear. Match train reference and plate lighting; no background, smoke slab, text, labels, logo, or checkerboard.
```

### 9. Scene 02 — fixed carriage doorway frame

**Save:** `scene-02-door-frame.png` and `scene-02-door-frame-mobile.png` in `public/assets/layers/scene-02/`; transparent RGBA.

**Desktop prompt** — attach train sheet, station plate, and train layer.
```text
Create only the fixed outer doorway frame for Tsukikage, on a 1600×900 full-canvas transparent RGBA layer. Match the attached train's central door at x50%, y61% exactly. Refined walnut surround with slim antique-brass edge, believable perspective and gentle warm spill; outer frame occupies approximately x30–70%, y22–84%, leaving a clean central opening. The frame must read clearly as a close foreground portal when scaled up. No door leaves, train body, station, text, watermark, checkerboard, or opaque fill.
```

**Mobile prompt** — attach train sheet, mobile station plate, and mobile train layer.
```text
Create the mobile version of the fixed Tsukikage doorway frame as a 1080×1920 transparent RGBA canvas. Match the attached mobile train door at x50%, y59% exactly; compose the frame around it at approximately x14–86%, y25–77%. Walnut and fine antique brass, warm light around a clear central opening. Keep frame edges visually continuous when it scales to fill the portrait viewport. No door leaves, train, station, text, checkerboard, or opaque background.
```

### 10. Scene 02 — left sliding door leaf

**Save:** `scene-02-door-left.png` and `scene-02-door-left-mobile.png` in `public/assets/layers/scene-02/`; transparent RGBA.

**Desktop prompt** — attach train sheet, station plate, and doorway frame.
```text
Paint only the LEFT sliding leaf of the canonical Tsukikage carriage doorway as a 1600×900 full-canvas transparent RGBA layer. It occupies exactly the left half of the attached centered frame from the center seam to the left jamb; its inner vertical edge meets x50% with no gap. Walnut wood and glass, fine gold moon-phase etching, correct scale/perspective, warm interior glow through glass. No frame, right leaf, train or station background, text, watermark, or checkerboard.
```

**Mobile prompt** — attach train sheet, mobile station plate, and mobile doorway frame.
```text
Paint only the LEFT sliding door leaf for the attached portrait Tsukikage frame, 1080×1920 transparent RGBA. Fit precisely from the center seam x50% to the left jamb; preserve the frame's y25–77% bounds and allow the leaf to translate left without revealing painted background. Walnut/glass, delicate gold moon-phase etching, consistent warm glow and perspective. No frame, right leaf, background, text, or checkerboard.
```

### 11. Scene 02 — right sliding door leaf

**Save:** `scene-02-door-right.png` and `scene-02-door-right-mobile.png` in `public/assets/layers/scene-02/`; transparent RGBA.

**Desktop prompt** — attach train sheet, station plate, and doorway frame.
```text
Paint only the RIGHT sliding leaf of the canonical Tsukikage carriage doorway as a 1600×900 full-canvas transparent RGBA layer. It occupies exactly the right half of the attached centered frame from x50% seam to the right jamb; the inner edge meets the left leaf with no gap. Match walnut/glass, fine gold moon-phase etching, door scale, perspective, and warm glow. No left leaf, frame, train/station background, text, watermark, or checkerboard.
```

**Mobile prompt** — attach train sheet, mobile station plate, and mobile doorway frame.
```text
Paint only the RIGHT sliding door leaf for the attached portrait Tsukikage frame, 1080×1920 transparent RGBA. Fit precisely from center seam x50% to the right jamb and match the frame's y25–77% bounds. It must slide right independently and reveal no painted background. Walnut/glass, fine gold moon-phase etching, matched warm light and perspective. No left leaf, frame, background, text, or checkerboard.
```

### 12. Scene 03 — warm train-interior backplate

**Save:** `scene-03-carriage.webp` · **1600×900** and `scene-03-carriage-mobile.webp` · **1080×1920**.

**Desktop prompt** — attach train reference and station doorway/interior reference as needed.
```text
Original richly painted theatrical-anime background, wide 16:9, 1600×900, inside the same No. 09 Tsukikage from the attached train reference. Intimate polished walnut panels, brass luggage rack, frosted amber globe lamp, deep plum velvet seat, subtle reflections and believable carriage perspective. Camera has just crossed the open doorway: warm amber continuity near center x50%, y53%, view points into the cabin. Put a clean empty arched window aperture on the right (x62–96%, y12–72%) with a uniform muted indigo glass underlay for separately layered scenery. Leave lower-left copy-safe area x6–48%, y76–94%. No Sora, exterior landscape, window-frame overlay, extra door, text, logo, watermark, UI, or blank black areas.
```

**Mobile prompt** — attach train reference and mobile station doorway/interior reference as needed.
```text
Recompose the same Tsukikage carriage as a 1080×1920 portrait anime-film background, not a crop. Rich walnut, brass, amber globe lamp, plum velvet seat; eye-level camera just inside the doorway with warm light centered x50%, y53%. Place a clean arched empty window aperture on the right x25–96%, y10–57%, filled only with uniform muted indigo underlay for separate window layers. Keep x5–95%, y84–96% calm for story copy. No Sora, scenery in window, frame overlay, extra doorway, text, logo, watermark, UI, or empty black.
```

### 13. Scene 03 — Sora seated layer

**Save:** `scene-03-sora-seated.png` and `scene-03-sora-seated-mobile.png` in `public/assets/layers/scene-03/`; transparent RGBA.

**Desktop prompt** — attach Sora sheet, train sheet, and desktop carriage plate.
```text
Using the attached master sheets, paint the exact canonical Sora seated quietly beside the window as a full-canvas 1600×900 transparent RGBA layer, matching the carriage plate's light and perspective. Position her in the lower-right/middle, face around x68%, y54%, body within x56–83%, y43–86%; keep her expression readable and lantern visible, away from lower-left story copy. Same chestnut bob/left hairpin, teal coat, rose-ivory scarf, crescent satchel, boots, octagonal brass lantern. Include only Sora, seat-contact shadow, and subtle transparent lantern spill; no cabin, window, text, or checkerboard.
```

**Mobile prompt** — attach Sora sheet, train sheet, and mobile carriage plate.
```text
Recompose canonical Sora seated for the 1080×1920 portrait carriage as a full-canvas transparent RGBA layer. Face at approximately x66%, y54%, body/coat within x48–88%, y46–84%; keep face, left hairpin, satchel crescent, and amber lantern clear and complete. Match the attached plate's seat and light, never cover the lower copy-safe region. Same exact identity/costume as Sora reference. Only character and subtle alpha contact/lantern glow; no cabin, window, typography, or checkerboard.
```

### 14. Scene 03 — distant window view

**Save:** `scene-03-window-view-far.webp` and `scene-03-window-view-far-mobile.webp` in `public/assets/layers/scene-03/`; opaque WebP, clipped to the window aperture.

**Desktop prompt** — attach train sheet and desktop carriage plate.
```text
Create the distant landscape visible through the attached carriage's arched-window aperture as a 1600×900 opaque WebP layer for later CSS clipping. A cool moonlit sky, luminous moon in the aperture's upper-right, layered distant indigo hills and a few far station lights, receding with calm painterly depth. Align the entire view to the plate's window opening x62–96%, y12–72%; keep the moon clear of Sora's face. No cabin, brass frame, foreground poles/rails, people, text, logo, or watermark.
```

**Mobile prompt** — attach train sheet and mobile carriage plate.
```text
Recompose the distant moonlit landscape for the 1080×1920 carriage window aperture x25–96%, y10–57%; opaque WebP to be clipped to that arch. Moon near the aperture's upper-right, layered cool indigo hills below and far lights only. Preserve a quiet, legible horizon and correct cabin-window perspective. No cabin, frame, Sora, foreground rails/poles, text, watermark, or empty dark void.
```

### 15. Scene 03 — near window scenery layer

**Save:** `scene-03-window-view-near.png` and `scene-03-window-view-near-mobile.png` in `public/assets/layers/scene-03/`; transparent RGBA.

**Desktop prompt** — attach desktop carriage plate and distant window view.
```text
Paint only near scenery seen through the attached arched window as a 1600×900 full-canvas transparent RGBA layer: a few close trackside poles, fine rails, cables and brief warm lights crossing the LOWER half of the window aperture x62–96%, y12–72%. Leave all pixels outside that aperture transparent; no cabin or frame. Perspective and scale must align to the supplied far hills. Rich painterly anime details, subtle motion-ready horizontal forms, no text, checkerboard, or opaque fill.
```

**Mobile prompt** — attach mobile carriage plate and mobile far-window view.
```text
Paint only the near trackside scenery for the portrait 1080×1920 carriage window, full-canvas transparent RGBA. Restrict poles, rails, fine cables and a few warm lights to the lower half of the aperture x25–96%, y10–57%; every other pixel is transparent. Align perspective to the supplied mobile far hills, make near forms larger than distant forms, and keep Sora's face outside this layer. No cabin, frame, text, checkerboard, or opaque fill.
```

### 16. Scene 03 — foreground arched window frame

**Save:** `scene-03-window-frame.png` and `scene-03-window-frame-mobile.png` in `public/assets/layers/scene-03/`; transparent RGBA.

**Desktop prompt** — attach train sheet and desktop carriage plate.
```text
Create only the foreground arched window frame for the exact Tsukikage carriage plate, 1600×900 full-canvas transparent RGBA. Match the plate aperture at x62–96%, y12–72%; polished walnut surround, restrained antique-brass inner trim, subtle realistic glass reflections at edges, and no fill inside the glass opening. Keep the view unobstructed and frame geometry precise for a camera push through the window. No cabin background, exterior landscape, people, text, checkerboard, or opaque pixels in the opening.
```

**Mobile prompt** — attach train sheet and mobile carriage plate.
```text
Recompose only the arched foreground window frame for the 1080×1920 mobile carriage, full-canvas transparent RGBA. Match the portrait aperture at x25–96%, y10–57%; warm walnut and fine brass edging, thin controlled glass reflections, no fill inside the opening. Align every edge to the attached plate; retain enough clear aperture for the view layers and a smooth camera push. No background, scenery, people, text, checkerboard, or opaque window fill.
```

## Export and integration notes

- Save WebP plates at the manifest's 1600×900 target and quality 82–86; target under 220 KB each. Keep references at 1344×756. Save alpha layers as PNG RGBA to preserve clean masks.
- For every layer, inspect against both a light checker and its intended plate; remove halos, opaque fringes, accidental cutout holes, and mismatched shadows. Do not save a visible checkerboard.
- Current `Plate` consumes only each scene's desktop/mobile backplate pair. Extra layer URLs are not currently configured in `release.ts`; the existing scene components still render procedural overlays (moon/reeds, train/doors, interior/window/Sora). In the artwork integration phase, replace or condition those existing stand-ins and place the listed alpha layers in their existing scene/transition slots. Do not leave an SVG/CSS stand-in superimposed on its finished art. No scene architecture change is needed for this handoff.
- Do not generate or integrate Scenes 04–08 as part of this asset batch.
