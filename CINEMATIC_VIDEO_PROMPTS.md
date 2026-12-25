# YŪGEN — Beyond the Moon (`幽玄`)
## External Cinematic Video Generation Prompts (Google Flow / Omni Flash 1.2 / Veo)

All **15 planned clips** are **pending external generation** and should be placed in `C:\Yugen\public\assets\cinematic\`.

### Canonical References (Attach to Every Relevant Generation)
- **Character Reference (`Sora`):** `public/assets/references/ref-sora-sheet.webp`
  - Young Japanese woman, chin-length warm dark-brown bob, small gold hairpin on right side, midnight-teal wool coat (`#1b424d`) with cream cuffs/collar, pale rose-ivory knit scarf (`#e8c6cf`), brown leather satchel with gold crescent clasp, dark brown lace-up boots, octagonal warm-amber brass lantern.
- **Train Reference (`Tsukikage No. 09`):** `public/assets/references/ref-train-sheet.webp`
  - Vintage steam locomotive & carriages, deep midnight-indigo body (`#0f1c3a`), antique gold trim (`#e6c98a`), glowing golden **crescent moon emblem** on smokebox front, warm amber arched carriage windows, brass bell, billowing soft silver-ivory steam.
- **Moon Continuity Rule:** The moon is **ALWAYS a FULL luminous moon** (never crescent) across every night scene.

---

## Priority Batch 1 — Opening Sequence (Generate First)

### 1. `01-invitation-idle.mp4`
- **Start Frame / Reference Image:** `public/assets/scenes/scene-01-invitation.webp`
- **Character Ref:** `public/assets/references/ref-sora-sheet.webp`
- **Train Ref:** None
- **End Frame / Composition:** Seamless loop returning softly to the start frame posture.
- **Duration / Ratio:** `6s` · `16:9` (target `1280×720` or `1920×1080`)
- **Subject & Environmental Motion:** Sora stands gazing gently toward the distant station beneath the giant full moon; her rose scarf and hair sway softly in a cool night breeze, her brass lantern flame flickers warmly. Foreground cyan pampas reeds wave organically, clouds drift slowly across the moonlit indigo sky, tiny warm fireflies glide at varied depths. Camera holds almost still with a delicate breathing drift.
- **Copy-Paste Prompt:**
  > Painterly theatrical Japanese anime film shot in the style of Makoto Shinkai and Studio Ghibli, seamlessly animating the provided start frame. A young woman (Sora, midnight-teal coat with cream cuffs, pale rose knit scarf, brown crescent-clasp satchel, holding a glowing warm-amber octagonal brass lantern) stands quietly beside moonlit valley railway tracks gazing toward a distant warm-lit wooden station under an enormous luminous full moon. Gentle continuous ambient motion: cool night wind ripples her rose scarf and chin-length brown hair, the lantern candle flickers softly illuminating nearby reeds, foreground silver-cyan pampas grass sways smoothly, wispy clouds drift lazily across the starry deep-indigo sky, and tiny golden fireflies float at different depths. Almost locked tripod shot with subtle cinematic breathing. Loopable tranquil ending, no cuts, no text, no watermarks.

### 2. `01-02-walk-to-station.mp4`
- **Start Frame:** `public/assets/scenes/scene-01-invitation.webp`
- **Character Ref:** `public/assets/references/ref-sora-sheet.webp`
- **Train Ref:** None
- **End Frame / Matching Composition:** Approaching the lantern-lit wooden Midnight Station eaves (`public/assets/scenes/scene-02-station.webp`, **before** the train arrives).
- **Duration / Ratio:** `6s` · `16:9`
- **Camera & Subject Motion:** Smooth forward tracking shot from slightly behind Sora as she walks naturally along the gravel path beside the rails toward the glowing wooden station. Her lantern swings gently in sync with her stride; wind tugs her scarf. Foreground reeds sweep past the camera left and right as the wooden station grows larger and warm hanging paper lanterns fill the frame.
- **Copy-Paste Prompt:**
  > Painterly theatrical Japanese anime tracking shot continuing directly from the provided start frame. Seen from three-quarters behind, Sora (midnight-teal coat, cream cuffs, pale rose scarf fluttering in the breeze, brown satchel with gold crescent clasp, carrying a glowing warm-amber octagonal brass lantern) walks naturally and calmly along the moonlit path beside the curved railway tracks toward the small glowing wooden station in the distance. Her footsteps are grounded and unhurried, the lantern sways gently with her stride, and foreground pampas reeds brush past the camera edges with rich depth-of-field parallax. The camera glides smoothly forward behind her, approaching the warm lantern-lit eaves of the midnight station beneath the full moon and starry indigo sky. Smooth single unbroken shot, no cuts, no text, no watermarks.

### 3. `02-train-arrival.mp4`
- **Start Frame:** `public/assets/scenes/scene-02-station.webp` (use as visual/lighting reference; ideally generate with empty tracks emerging into arrival, OR prompt train pulling smoothly into final stop matching the plate).
- **Character Ref:** `public/assets/references/ref-sora-sheet.webp`
- **Train Ref:** `public/assets/references/ref-train-sheet.webp`
- **End Frame / Matching Composition:** Matches `public/assets/scenes/scene-02-station.webp` with *Tsukikage No. 09* stopped beside the wooden platform, glowing headlight softened, steam rising into the starry sky.
- **Duration / Ratio:** `8s` · `16:9`
- **Camera & Subject Motion:** A warm headlight pierces the mountain mist down the tracks; the vintage midnight-indigo and antique-gold steam locomotive *Tsukikage No. 09* (glowing golden crescent emblem on front) glides smoothly toward the lantern-lit station, driving wheels rotating accurately, coupling rods turning, soft silver steam billowing upward past the starry Milky Way, decelerating smoothly to a quiet stop beside the wet reflective platform as paper lanterns sway gently.
- **Copy-Paste Prompt:**
  > Painterly theatrical Japanese anime film shot matching the provided midnight station atmosphere and Tsukikage train reference. From an empty lantern-lit rural Japanese wooden station at night beneath starry indigo mountains and drifting mist, a bright warm golden headlight beam cuts through the haze down the curved rails. The ornate vintage midnight-indigo and antique-gold steam locomotive Tsukikage (with a glowing golden crescent moon emblem on the smokebox nose and warm amber arched carriage windows) glides into the station and decelerates smoothly to a gentle halt beside the damp reflective wooden platform. Spoked driving wheels and connecting rods rotate physically in sync with the braking motion, soft plumes of glowing silver steam billow upward from the smokestack into the Milky Way, and hanging amber paper lanterns sway softly from the breeze. Single unbroken cinematic shot, consistent anime lighting, no text, no watermarks.

---

## Priority Batch 2 — Boarding & Carriage Journey

### 4. `02-03-board-train.mp4`
- **Start Frame:** `public/assets/scenes/scene-02-station.webp`
- **Character Ref:** `public/assets/references/ref-sora-sheet.webp`
- **Train Ref:** `public/assets/references/ref-train-sheet.webp`
- **End Frame:** `public/assets/scenes/scene-03-carriage.webp`
- **Duration / Ratio:** `6s` · `16:9`
- **Copy-Paste Prompt:**
  > Painterly theatrical Japanese anime continuous shot transitioning from the stopped midnight-indigo and gold steam train at the lantern-lit station into its warm interior. Sora (midnight-teal coat, pale rose scarf, brown crescent satchel, glowing octagonal brass lantern) steps onto the carriage doorway as the ornate brass-trimmed walnut double sliding doors glide open, releasing warm amber light into the cool mist. The camera tracks smoothly through the open doorway into the vintage wood-paneled railway carriage with plush burgundy seats, brass luggage racks, glowing globe lamps, and a large arched window framing the full moon outside. Seamless single unbroken camera push, no cuts, no text, no watermarks.

### 5. `03-carriage-journey.mp4`
- **Start Frame:** `public/assets/scenes/scene-03-carriage.webp`
- **Character Ref:** `public/assets/references/ref-sora-sheet.webp`
- **Train Ref:** `public/assets/references/ref-train-sheet.webp`
- **End Frame:** Same framing as `scene-03-carriage.webp`, Sora gazing thoughtfully out the arched window toward a bright **full moon** (note: instruct generator explicitly to keep the moon FULL, not crescent).
- **Duration / Ratio:** `6s` · `16:9`
- **Copy-Paste Prompt:**
  > Painterly theatrical Japanese anime interior shot matching the provided carriage start frame, with the moon outside corrected to a luminous FULL moon (not crescent). Inside the warm walnut-paneled vintage train carriage with glowing ceiling globe lamps and burgundy velvet seats, Sora sits calmly with her satchel and rests her octagonal brass lantern on the small window table. She blinks naturally, takes a quiet breath, and slowly turns her gaze out through the large arched window. Outside the glass, moonlit pine trees, utility poles, distant hills, and tiny warm town lights rush smoothly past at layered parallax speeds while the full moon stays nearly still above drifting clouds. Soft reflections shimmer across the glass and the hanging globe lamp sways subtly with the rhythm of the rails. Gentle handheld-like breathing camera, no cuts, no text, no watermarks.

### 6. `03-04a-window-dive.mp4`
- **Start Frame:** `public/assets/scenes/scene-03-carriage.webp`
- **End Frame:** `public/assets/scenes/scene-04a-underwater.webp`
- **Duration / Ratio:** `6s` · `16:9`
- **Copy-Paste Prompt:**
  > Painterly theatrical Japanese anime seamless transition shot. Starting inside the warm vintage train carriage with Sora seated beside the arched window and glowing brass lantern, the camera glides smoothly forward toward the glass window pane. Her gentle reflection fades as the brass frame expands past the edges of the screen. The night sky beyond the glass transforms organically into shimmering deep-turquoise underwater sunlight, caustics, and rising streams of luminous bubbles, carrying the camera seamlessly into a vast submerged ancient temple city beneath the sea where glowing cyan jellyfish drift past sunken railway arches. Single unbroken magical transition, no cuts, no text, no watermarks.

---

## Priority Batch 3 — The Worlds Between

### 7. `04a-underwater-journey.mp4`
- **Start Frame:** `public/assets/scenes/scene-04a-underwater.webp`
- **Duration / Ratio:** `6s` · `16:9`
- **Copy-Paste Prompt:**
  > Painterly theatrical Japanese anime underwater fantasy shot continuing smoothly from the provided start frame. Deep turquoise and luminous cyan sunlight shafts filter down over sunken ancient stone arches and curving submerged railway tracks. Translucent bioluminescent jellyfish pulse gracefully upward, schools of silver fish dart harmoniously through the pillars, kelp sways slowly in the current, and sparkling bubbles rise across foreground and background depths as the camera drifts forward weightlessly. No cuts, no text, no watermarks.

### 8. `04a-04b-world-transition.mp4`
- **Start Frame:** `public/assets/scenes/scene-04a-underwater.webp`
- **End Frame:** `public/assets/scenes/scene-04b-sakura.webp`
- **Duration / Ratio:** `5s` · `16:9`
- **Copy-Paste Prompt:**
  > Painterly theatrical Japanese anime magical transition shot. The camera ascends gracefully from the luminous turquoise underwater memory sea toward the rippling sunlit water surface. Rising bubbles brighten into glowing golden motes and morph effortlessly as the camera breaks through the surface into soft twilight pink cherry blossom petals drifting through a tranquil violet Japanese garden filled with stone bridges, glowing lanterns, and towering blooming sakura trees. Seamless unbroken upward motion, no cuts, no text, no watermarks.

### 9. `04b-sakura-journey.mp4`
- **Start Frame:** `public/assets/scenes/scene-04b-sakura.webp`
- **Character Ref:** `public/assets/references/ref-sora-sheet.webp`
- **Duration / Ratio:** `6s` · `16:9`
- **Copy-Paste Prompt:**
  > Painterly theatrical Japanese anime shot animating the provided cherry blossom garden start frame. Thousands of delicate pink sakura petals drift lazily on a twilight breeze past towering blooming trees, arched wooden bridges, and warm stone lanterns reflecting softly in a flowing shallow stream. Sora walks gracefully across the distant stone pathway holding her warm brass lantern while violet sunset clouds glow gently over the mountains. Slow poetic dolly forward, no cuts, no text, no watermarks.

### 10. `04b-04c-world-transition.mp4`
- **Start Frame:** `public/assets/scenes/scene-04b-sakura.webp`
- **End Frame:** `public/assets/scenes/scene-04c-islands.webp`
- **Duration / Ratio:** `5s` · `16:9`
- **Copy-Paste Prompt:**
  > Painterly theatrical Japanese anime aerial transition shot. The camera tilts upward through swirling pink cherry blossom petals blooming across the twilight violet sky; petals catch golden sunset light and dissolve seamlessly into misty sunlit clouds parting to reveal monumental floating sky islands joined by stone railway viaducts hovering high above a sea of clouds. Smooth continuous upward camera sweep, no cuts, no text, no watermarks.

### 11. `04c-cloud-journey.mp4`
- **Start Frame:** `public/assets/scenes/scene-04c-islands.webp`
- **Train Ref:** `public/assets/references/ref-train-sheet.webp`
- **Duration / Ratio:** `6s` · `16:9`
- **Copy-Paste Prompt:**
  > Painterly theatrical Japanese anime aerial shot animating the provided floating islands start frame. Towering sunlit cloud banks drift slowly beneath lush mossy floating islands connected by ancient arched stone viaducts, with silver waterfalls cascading downward into golden mist. Distant birds soar gently through warm amber sunbeams as the tiny midnight-indigo Tsukikage train crosses the high sky bridge trailing soft ivory steam. Sweeping majestic camera drift, no cuts, no text, no watermarks.

### 12. `04c-05-observatory-transition.mp4`
- **Start Frame:** `public/assets/scenes/scene-04c-islands.webp`
- **End Frame:** `public/assets/scenes/scene-05-observatory.webp`
- **Duration / Ratio:** `6s` · `16:9`
- **Copy-Paste Prompt:**
  > Painterly theatrical Japanese anime rising aerial shot. From the sunlit floating cloud islands, the camera ascends smoothly higher through thinning twilight clouds as warm golden light cools into deep velvet indigo filled with glittering stars. Ahead through the parting mist emerges the monumental brass-and-glass celestial observatory perched high above the cloud sea beneath a giant luminous full moon. Unbroken soaring transition, no cuts, no text, no watermarks.

---

## Priority Batch 4 — Climax, Premiere & Return

### 13. `05-celestial-climax.mp4`
- **Start Frame:** `public/assets/scenes/scene-05-observatory.webp`
- **Duration / Ratio:** `7s` · `16:9`
- **Copy-Paste Prompt:**
  > Painterly theatrical Japanese anime climax shot animating the provided celestial observatory start frame. Monumental antique-gold astronomical armillary rings rotate smoothly around the glass observatory dome beneath an enormous luminous full moon and swirling Milky Way stars. Subtle golden starlight motes rise gently around the terrace balustrade as the camera glides smoothly forward toward the glowing central telescope archway. Majestic, awe-inspiring pacing, no cuts, no text, no watermarks.

### 14. `05-06-premiere-reveal.mp4`
- **Start Frame:** `public/assets/scenes/scene-05-observatory.webp`
- **End Frame:** `public/assets/scenes/scene-06-cinema.webp`
- **Duration / Ratio:** `6s` · `16:9`
- **Copy-Paste Prompt:**
  > Painterly theatrical Japanese anime transition shot connecting the celestial observatory to the golden screening gallery. As the rotating antique-brass astronomical rings align directly before the full moon, a soft bloom of champagne-gold light expands across the frame, revealing the vaulted dark blue-stone celestial cinema chamber with hanging warm lanterns, reflective starry floor, and glowing armillary arches. Slow poised forward push, no cuts, no text, no watermarks.

### 15. `08-sunrise-return.mp4`
- **Start Frame:** `public/assets/scenes/scene-08-sunrise.webp`
- **Character Ref:** `public/assets/references/ref-sora-sheet.webp`
- **Train Ref:** `public/assets/references/ref-train-sheet.webp`
- **Duration / Ratio:** `8s` · `16:9`
- **Copy-Paste Prompt:**
  > Painterly theatrical Japanese anime finale shot animating the provided golden-peach sunrise landscape. Sora (seen from behind in her midnight-teal coat, pale rose scarf fluttering lightly in the morning breeze, crescent satchel, brass lantern unlit at her side) stands peacefully on the dewy grassy hillside overlooking misty green Japanese valleys as the vintage midnight-indigo steam train Tsukikage winds calmly away along the sunlit curved railway ridge toward distant golden-lavender mountains, trailing soft ivory steam beneath soaring white birds and warm glowing dawn clouds. Tranquil slow-breathing camera, hopeful emotional resolution, no cuts, no text, no watermarks.
