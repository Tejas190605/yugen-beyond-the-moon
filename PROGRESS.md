# YŪGEN production notes

Branch `cinematic-video-v3`. The pre-takeover snapshot is `checkpoint-before-yugen-corrections` at `ccc26aa`. The earlier `checkpoint-before-7scene-pixi` tag at `c53dd01` remains in place.

## Seven chapters

| Chapter | Interactive action | Ambient details |
| --- | --- | --- |
| 01 · The Last Train | The engine, tender and two coaches approach along the straight platform. Sora stands on the platform with a swinging lamp. | Breath, scarf and hair, smoke, beam, rail shine, grasses, clouds, valley mist and fireflies |
| 02 · No. 09 Tsukikage | Three window masks separate the carriage from passing mountains, trees, poles and wires. | Sway, blink with reflection, breath, hair and scarf, lantern, passing light and dust |
| 03 · The Memory Sea | The train follows the viaduct behind the stone lanterns. | Fish schools, pulsing jellyfish, tentacles, bubbles, surface refraction, caustics, haze and kelp |
| 04 · The Bridge of Returns | Sora lifts her forearm. The lamp handle follows her grip to 42% and then separates as her arm lowers. | Moving hair and scarf, petals, water shimmer, ripples and reflected light |
| 05 · Above the Clouds | The train crosses the sky viaduct as the camera pulls back. | Waterfalls, steam and near and distant clouds |
| 06 · Beyond the Moon | Lantern light disperses toward the turning brass wheel, the moon brightens and the doorway lights up. | Stars, scarf, hair and water movement |
| 07 · First Light | The train recedes along the far leg of the curve while the valley warms and the lantern dims. | Birds, mist, steam, hair, scarf and grasses |

## Verification

- TypeScript and Vite production build passed. The initial repository had no automated test command. The two Python browser scripts in this branch add repeatable checks.
- Chromium desktop and emulated mobile screenshots cover five positions per chapter, with additional checks at tablet and phone landscape sizes. Review included the vehicle contact line, carriage mask edges, lantern separation and foreground occlusion. The scripts also capture release sections.
- The production preview passed direct chapter and keyboard navigation, close forward and reverse boundary crossings, distant seeks, reloads, trailer playback and desktop fullscreen, soundtrack seeking, mutual pause, byte comparisons for poster and MP3 downloads, simulated clipboard fallback and replay.
- Tested Chromium with WebGL available and disabled, reduced motion, 110 ms latency and an 820,000 byte/s download cap. A separate held-request test compared the entire outgoing canvas before and during the missing island image.
- The recording is a silent automated scroll. Review the supplied evidence in the local `test-results` directory. Captures and older video/frame experiments are excluded from the Vercel upload.

## Scope

The experience is a layered illustration. Sora uses cutout animation at the station and bridge, with local painted motion in the carriage, observatory and valley. The train uses a common perspective-projected illustration. Wheel highlights move while the mechanical linkage remains painted. The arm pivots at the elbow and the hand retains the drawn grip. Portrait screens use colour-matched margins to retain the action. Physical phones, Safari and Firefox were outside the Chromium test matrix. The optional media player uses the existing pre-rendered concept trailer and procedural score.

See [artwork edits](ARTWORK_EDITS.md) for filenames, sources and prompts. The original planning and clip documents describe earlier milestones.
