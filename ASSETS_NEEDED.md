> Historical planning document. See [production notes](PROGRESS.md) and [artwork edits](ARTWORK_EDITS.md) for the current seven-chapter implementation.

# YŪGEN artwork needed

The workspace contains no finished scene artwork. Current SVG/CSS/Canvas illustrations are temporary layout and motion stand-ins. Keep the generated art free of text, logos, watermarks, UI, and embedded titles; render all copy in HTML.

The complete production handoff, layer breakdown, exact public paths, alignment specs, reference inputs, and copy-ready desktop/mobile prompts are in [ASSET_GENERATION_PROMPTS.md](./ASSET_GENERATION_PROMPTS.md). That handoff supersedes the earlier single-composite prompts below: scene plates are environment backplates, with character and transition elements generated as separate layers.

## Needed for the current three-scene prototype

Provide a wide master and an intentionally composed mobile variant for each scene:

| Scene | Desktop file | Desktop size | Mobile file | Mobile size |
|---|---|---:|---|---:|
| 01 — Invitation | `scene-01-invitation.webp` | 1600×900 (16:9) | `scene-01-invitation-mobile.webp` | 1080×1920 (9:16) |
| 02 — Midnight Station | `scene-02-station.webp` | 1600×900 (16:9) | `scene-02-station-mobile.webp` | 1080×1920 (9:16) |
| 03 — The Traveller | `scene-03-carriage.webp` | 1600×900 (16:9) | `scene-03-carriage-mobile.webp` | 1080×1920 (9:16) |

Generate two continuity references first:

- `ref-sora-sheet.webp` — 1344×756 (16:9); front, three-quarter, and back views of the same 19–21-year-old traveller; warm dark-chestnut bob with a slender left gold hairpin, amber-hazel eyes, midnight-teal coat, rose-ivory scarf, brown crescent-clasp satchel, dark boots, and octagonal brass lantern. Neutral uncluttered background; no text.
- `ref-train-sheet.webp` — 1344×756 (16:9); consistent exterior and interior views of the vintage midnight-indigo No. 09 Tsukikage, antique-gold trim, arched warm windows, crescent headlamp, walnut interior, plum velvet, brass racks, and globe lamps. No text.

### Scene 01 — Invitation

- **Composition:** Moonlit meadow at blue hour; a huge luminous moon over layered indigo mountains and a valley. Railway tracks converge toward a distant station. Place Sora in three-quarter back view in the lower-left third, lantern visible, with open sky around the title area. Add richly layered reeds and a few fireflies; preserve the moon and Sora as focal points on mobile.
- **Layers:** Separate distant sky/moon, mountains, valley and tracks, Sora, and near reeds/fireflies where possible. Keep the horizon and character silhouette aligned across layers.
- **Connection:** The tracks point toward the station in Scene 02; retain the indigo/silver palette and warm lantern as the visual bridge.
- **Image prompt:** “Original painterly anime film background, quiet moonlit meadow, enormous luminous full moon, layered deep-indigo mountain valley, railway tracks converging toward a tiny distant Japanese rural station, young woman seen three-quarter from behind in a long midnight-teal coat and rose-ivory scarf, brown cross-body satchel, holding a small octagonal warm-brass lantern, richly detailed foreground reeds, drifting mist, sparse fireflies, cinematic atmospheric depth, restrained film grain, luminous moonlight, elegant negative space in upper-left for separately typeset title, no text, no logo, no watermark, no UI.” For mobile, recompose vertically with the full moon in the upper third, Sora and lantern fully visible in the lower-middle, and tracks leading from the foreground to the horizon.

### Scene 02 — Midnight Station

- **Composition:** A distinct wooden rural Japanese-inspired platform at midnight, viewed diagonally along the rails. Layered timber architecture and warm paper lanterns frame a deep-indigo Tsukikage arriving from the left; make its brass-trimmed doorway readable near the center. Wet track reflections and low mist add depth.
- **Layers:** Separate station/building, distant hills and night sky, platform/rails, train, lanterns, and optional mist/reflections. Keep train door geometry consistent with `ref-train-sheet.webp`.
- **Connection:** Carry the invitation's track direction into the platform. Doorway should align with the central transition and glow walnut-gold to motivate entry into Scene 03.
- **Image prompt:** “Original painterly anime film background, remote Japanese-inspired wooden railway station at midnight, diagonal platform receding into mist, rich timber beams and tiled roof, warm paper lanterns, wet reflective rails in foreground, layered dark mountains, phantom sleeper train No. 09 Tsukikage arriving from the left, lacquered midnight-indigo carriages with antique brass pinstriping, arched amber windows, clearly visible central brass-framed sliding doorway, cinematic depth and atmospheric lighting, no characters in foreground, no text, no logo, no watermark, no UI.” For mobile, recompose in portrait with station roof above and the train doorway centered; preserve the train silhouette and rails rather than cropping them from the wide master.

### Scene 03 — The Traveller

- **Composition:** A warm walnut sleeper carriage with brass luggage racks, frosted globe lamps, plum velvet seating, and a large arched window on the right. Sora sits in three-quarter profile beside the window; maintain the coat, scarf, satchel, hairpin, and lantern exactly as the reference. Moonlit scenery moves beyond the glass.
- **Layers:** Separate walnut interior, window/frame, exterior sky and hills, Sora, seat, and foreground reflections. The window should remain a clean transition focal point into the next world.
- **Connection:** Match the golden doorway glow from Scene 02, then place a cool moonlit landscape outside to lead naturally toward the turquoise underwater transition.
- **Image prompt:** “Original painterly anime film background, intimate vintage phantom-train sleeper carriage, polished warm walnut panels, elegant antique brass luggage rack and trim, frosted amber globe lamps, deep plum velvet seat, large arched window on the right showing layered moonlit hills gliding past, young woman Sora seated quietly beside the window in the exact midnight-teal coat, rose-ivory scarf, brown crescent-clasp satchel and left gold hairpin from the supplied character reference, small octagonal brass lantern, reflective glass, warm interior against cool exterior, uncluttered composition with clear face and window, no text, no logo, no watermark, no UI.” For mobile, recompose as a portrait interior with Sora's face and upper body in the lower third and the full arched window above/alongside her; keep the window frame and lantern visible.

## Later milestones (not part of the current implementation)

When those scenes are scheduled, create unique desktop and mobile plates for underwater, sakura, floating islands, observatory, premiere poster, soundtrack cover, and sunrise. Do not recycle any of the three plates above.
