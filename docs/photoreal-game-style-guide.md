
**Game review still pending:** Brayden's chatgpt.site game preview redirected to an OpenAI login page, so the game has not been reviewed. It still needs a review once an accessible link, screen recording, or screenshots are available.

Only two bookmarks are directly about recent AI-built games: a jungle dinosaur hunter and a city flying game. Both are browser games built with Three.js. No bookmarked post included a full photorealistic image-generation prompt. The prompts below are newly written from these references; anything quoted from a creator is marked as such.

## 1. Relevant Bookmarks Found

### Direct game and 3D references

1. **@Leo_Elory — Dec 20, 2026** — https://x.com/Leo_Elory/status/2134728673073004919
   - **Tools:** Astra 6.3, Codex, Three.js; subagents. The author says no Blender was used.
   - **Takeaway:** The strongest playable-game reference. A first-person, Jurassic Park-style dinosaur hunting game that runs fully in the browser. Dense rainforest, framed by large foreground ferns and an overhead branch; warm sunlight filters through cool haze. The weapon in the lower right has distinct black, off-white and orange parts, small vents, a cyan display and a minimally cluttered crosshair.
   - **Author replies:** "The agents worked for 14 hours" and "I spent about ~10 minutes prompting this" (https://x.com/Leo_Elory/status/2135073588529033624). The author also said the game "can be improved" after about an hour of playtesting.
   - **Workflow quote:** "use Max or Pro reasoning effort in Codex and then tell it to work for a set amount of time on a very specific task and to keep iterating and improving until the clock ends" (https://x.com/Leo_Elory/status/2134772387082010894).
   - **Modeling quotes:** "I have found that generating the 3D models with code rather than Blender is the best approach" (https://x.com/Leo_Elory/status/2135072029602914324), and "Astra 6.3 tends to use Three.js by default unless you explicitly tell it to use Blender" (https://x.com/Leo_Elory/status/2134766754996035712). Another reply notes that requesting unlimited ammo produced a large ammo counter: reserve ammo reads 999.
   - **Limitation observed:** In the sampled combat frames, the close-up dinosaurs look smoother and less detailed than the weapon and vegetation.

2. **@praneelmkdir — Dec 25, 2026** — https://x.com/praneelmkdir/status/2136579074508329296
   - **Quoted post:** https://x.com/praneelmkdir/status/2136169297407840665 (Dec 24, 2026).
   - **Tools:** Free, open-source Claude Code skill; plain JavaScript and Three.js; Python pipeline using OpenStreetMap and other map data. Repo: https://github.com/pk-code-pk/flyaroundbkk
   - **Takeaway:** A reusable skill that builds a flyable 3D game for any named city. The author says: "Get the skill (open the project in Claude Code and name your city)". The repo's example prompt is "Make this for Rotterdam".
   - **Visuals:** Twilight Bangkok with a purple-to-orange sky, a warm golden Wat Arun as the focal point, dense low-rise districts, orange and blue temple roofs, and lines of white and red traffic lights. Controls include clear, haze, rain, storm, film look, and a time-of-day timeline. In rain and storm frames, the amber bridge reflects in the river and diagonal rain streaks cover the view.
   - **Linked repo details:** Base geography comes from map data; the engine adds facades, traffic, people, boats, weather and light; distinctive landmarks are modeled separately. The skill recommends custom modeling three to five landmarks. It says to inspect screenshots because "no errors" does not mean it looks right, and to check both day and night. It also has checks for desktop, phone, and Windows shader compatibility. Some of Bangkok's ground imagery is noncommercial, so check data licenses before reusing it.
   - **Limitation observed:** In the repo's Miami image, the overall dusk scene reads well, but close buildings have simple, flat, grid-like facades. Close-range materials need an extra pass.

3. **@filicroval — Dec 23, 2026** — https://x.com/filicroval/status/2135846393105285501
   - **Tools:** Astra 6.3, code only.
   - **Takeaway:** Recreation of Levi vs. Zeke from Attack on Titan, described as "zero image gen, zero video gen" and "all 3,700 frames are pure code". The preview stacks the generated frame above the "Original Reference". It is stylized anime, not photorealism. Useful for its verification method: compare the output directly against a reference using the same framing. The generated frame differs slightly from the reference in the background and in the brightness of the character.

4. **@filicroval — Dec 12, 2026** — https://x.com/filicroval/status/2131874346406920609
   - **Tools:** GPT-6.3 Astra.
   - **Takeaway:** Gojo's Domain Expansion scene recreated with "ONLY code. no image gen, no video gen". The preview again stacks generated and original frames. This is another stylized anime reference, useful mainly as a code-only workflow and comparison pattern.

5. **@DrewPavlou — Dec 27, 2026** — https://x.com/DrewPavlou/status/2137369126180176336
   - **Tools:** Claude.
   - **Takeaway:** Interactive 3D globe showing WWII day by day. It is an informational map rather than a photorealistic scene: shaded terrain, lighter shallow coastal water, translucent territory colors, a blue atmospheric rim, and UI kept at the edges. In a reply, the author said they asked in plain English "to create an interactive 3D globe that would allow users to track WWII in great detail" (https://x.com/DrewPavlou/status/2137390536629899513).

### Adjacent photorealistic and cinematic references

6. **@EiiKwesiKay — Dec 25, 2026** — https://x.com/EiiKwesiKay/status/2136448535054975346
   - **Tools:** Not stated.
   - **Takeaway:** Futuristic city imagery. Strong blue environments contrasted with warm amber light; glass walls, polished reflective floors, metallic structures, vegetation on buildings, water reflections, and foreground architecture framing large vistas. Usable for sci-fi environments and concept art.

7. **@Spicy_Rich — Dec 27, 2026** — https://x.com/Spicy_Rich/status/2137241421002195004
   - **Tools:** AI tools, not named. The poster credited lionandlambfilms in a reply.
   - **Takeaway:** AI short film "Wilderness". The thumbnail shows a tightly cropped face partly behind ornate, worn bronze armor, with warm rim light in curly hair, visible skin texture, and a softly blurred background. Other sampled frames use very dark, desaturated lighting; one sampled frame is almost completely black, which would be too dark for gameplay.

8. **@Uncanny_Harry — Dec 23, 2026** — https://x.com/Uncanny_Harry/status/2135724111460511804
   - **Tools:** Meta Muse video extended; Seed Audio; Epidemic Sound.
   - **Takeaway:** A two-minute continuous shot. The author says: "Create a 30 second video then extend it as many times as you like with references." The preview shows a ruined concrete building from a low angle, with broken slab edges, exposed reinforcement, dangling cables, broken windows, airborne debris, and small warm interior lights against a cold gray sky.
   - **Reply quote:** "No drift but I did generate extra takes and pick the best before extending" (https://x.com/Uncanny_Harry/status/2136114147335262716). Applies to cinematics and trailers more than real-time rendering.

9. **@theigniscode — Dec 26, 2026** — https://x.com/theigniscode/status/2137035823501410631
   - **Tools:** AI, not named.
   - **Takeaway:** Bookmarked for the sense of danger and emotion in an AI clip. The dark, letterboxed preview shows a large armored silhouette, green-gray smoke, embers, and orange energy effects. The center of the image is hard to read; use a restrained version of this look for gameplay.

10. **@yazzxv — Dec 23, 2026** — https://x.com/yazzxv/status/2135742804932350089
    - **Tools:** AI, not named.
    - **Takeaway:** Dark underwater close-up with turquoise light entering from the upper left, pale bumps and streaks along a textured creature surface, and deep blue water obscuring the rest. The quoted post is https://x.com/yazzxv/status/2135726250299924741.

11. **@posta_octavian — Dec 27, 2026** — https://x.com/posta_octavian/status/2137227844027838604
    - **Quoted post:** https://x.com/bloomjpg/status/2137059735203418442
    - **Tools:** Not stated.
    - **Takeaway:** A virtual office used as a useful counterexample. Large empty floor areas are smooth and uniformly colored, walls and furniture are simple, and some faces look distorted. This shows the kind of flat, repetitive surfaces a realism pass should replace.

12. **Supporting workflow bookmarks:**
    - **@emberclips_ai — Dec 25, 2026** — https://x.com/emberclips_ai/status/2136582945460953103: Claude connected to Higgsfield Anime Studio through MCP, starting from a source document and running a custom pipeline. Anime, not photorealistic.
    - **@seeconvm — Dec 24, 2026** — https://x.com/seeconvm/status/2136205325078290732: A reusable Claude Opus 5.6 skill that turns one idea into an anime episode.
    - **@Jinchuanshuo — Dec 26, 2026** — https://x.com/Jinchuanshuo/status/2136743568815395080: Discusses a 95-minute Higgsfield AI film whose prompts and assets were reportedly released, and emphasizes prompt engineering and asset management.
    - **@gregisenberg — Dec 27, 2026** — https://x.com/gregisenberg/status/2137236965057830913: Comments on Claude Opus 5.6 3D builds, mainly for physical-product businesses.

## 2. Photorealistic Game Graphics Style Guide

**Lighting and atmosphere**
- Use one dominant motivated light and a contrasting ambient color. The dinosaur game has warm yellow-green sunlight against cool blue-green haze. Bangkok and the futuristic city pair warm amber artificial lights with cool blue or purple surroundings.
- Show the air itself. In the jungle, slanted light shafts pass between trees, and successive layers of trunks become paler and less distinct with distance.
- Separate shadow from unreadable darkness. Gameplay needs enough ambient fill to show paths, enemies and interactable objects; some of the cinematic bookmarks are much darker than a playable game should be.
- Make weather and time of day affect the whole scene. Bangkok changes sky, visibility, rain and reflections across its clear, haze, rain and storm settings.
- At night, vary window and street lighting and let landmarks stand out with warmer illumination. Keep bloom limited to bright sources such as signs, windows and engines.

**Textures, materials and PBR**
- Give every object several distinct material zones. The dinosaur game's rifle combines matte black polymer, off-white panels, orange accents, dark metal and a glowing screen; the glove has folds and seams.
- Use surface variation tied to the environment: moss on rocks and roots, fallen leaves and gravel on the path, puddles, moss or plants on futuristic buildings, and broken concrete with exposed reinforcement in ruins.
- Wet surfaces should darken and become more reflective without turning every surface into a mirror. Water in the references reflects nearby lights in broken streaks.
- For characters and creatures, use close-up detail such as visible skin texture, individual hair strands, and varied metal roughness, as in the Wilderness thumbnail. Bring creatures up to the same detail level as the environment.
- Avoid large, uniform, smooth surfaces like the floor in the virtual office, and add close-range detail to repetitive facades like those visible in Miami.

**Camera, lens and post-processing**
- Frame gameplay through layers: foreground vegetation or architecture at the edges, a readable midground subject, and a hazy background. Keep the center of the gameplay view clear.
- Use a stable eye-level camera for first-person play, with status information integrated into the held object and only a small crosshair at the center.
- For establishing shots, use elevated aerial views with rivers, roads or bridges leading toward a landmark. Low-angle shots make ruins and megastructures feel larger.
- Reserve shallow depth of field and strong handheld motion for cutscenes and trailers. Bangkok includes a separate "Film look" toggle, a useful way to let players switch cinematic grading.
- Apply light, natural color grading and preserve detail. Heavy blur, heavy grain and crushed blacks hurt gameplay readability.

**Geometry and environment density**
- Build natural environments in scales: large trees and overhanging branches, hanging vines, broad-leaf plants, ferns, then small ground debris. Vary size, rotation and spacing.
- Make cities dense and active, with varied building heights, roof shapes, roads, traffic, people and water.
- Spend the highest modeling effort on a few recognizable landmarks and on objects close to the camera, such as weapons and hands.
- Ground objects with contact shadows and blend transitions between terrain, rocks, roots and buildings.

**Tool and workflow stacks**
- **Playable browser games:** Astra 6.3 in Codex → procedurally generated Three.js assets → long, focused iteration → playtesting. Blender can be requested explicitly if preferred.
- **Real-world cities:** Claude Code + the fly-around-city skill → map-data pipeline → Three.js engine → custom landmarks → screenshot checks on desktop and mobile, by day and by night.
- **Visual verification:** Supply a reference image or video, then render the game from matching viewpoints and compare side by side.
- **Cutscenes and concept art:** Claude plus a media tool, such as Higgsfield through MCP; for longer video, generate several takes, choose the best, and extend using consistent references.
- Keep reusable art direction in a saved skill so multiple scenes follow the same rules.

## 3. Detailed Prompt List & Templates

All prompts in this section are new templates derived from the references above.

### Master upgrade prompt
```text
Upgrade [SCENE OR GAME] to photorealistic real-time 3D graphics in [ENGINE, e.g. Three.js / Unreal Engine 5 / Unity / Godot]. Preserve the existing layout, gameplay, controls, collision, and camera. Implement the changes in the actual game renderer, not as a replacement image.

Art direction: [TIME OF DAY AND WEATHER]. Use one dominant light source coming from [DIRECTION], with [WARM/COOL] key light and [CONTRASTING COLOR] ambient fill. Add atmospheric perspective so distant objects gradually lose contrast.

Replace flat colors with physically based materials. Give each surface its own base color, roughness, metallic, normal, and ambient-occlusion detail. Add natural variation and wear consistent with the environment. Fill the foreground, middle ground, and background with varied, correctly scaled objects while keeping the playable route and important objects readable.

Finish with soft shadows, contact shadows, realistic reflections, and restrained filmic tone mapping. Capture screenshots from [3–5 LOCATIONS], inspect them, and fix anything that still looks flat, repetitive, plastic, floating, or too dark.
```

### Scene and environment realism
**A. Jungle first-person level**
```text
Create or upgrade a photorealistic first-person [JUNGLE/FOREST] level. A narrow dirt and gravel path leads from the camera toward a hazy opening in the distance. Place massive trees with buttress roots and deeply grooved bark on both sides, hanging vines, and an overhead branch framing the top of the view. Add several layers of broad tropical leaves, ferns, moss-covered rocks, fallen leaves, and a few small [ORANGE/RED] flowers as color accents. Vary the scale, rotation, and density of vegetation to avoid visible repetition. Keep the main path and enemy silhouettes clear.
```

**B. Dense city**
```text
Build or upgrade a photorealistic city in [LOCATION] at dusk. Include a recognizable central landmark, varied towers and low-rise buildings, streets, bridges, and [RIVER/WATERFRONT]. Generate the broad city layout procedurally, then custom-model the three to five most recognizable landmarks with accurate silhouettes. Give nearby facades recessed windows, frames, balconies, rooftop equipment, signs, and varied materials. Add moving traffic with white headlights and red taillights, plus pedestrians and street furniture. Remove any overlap between custom landmarks and generated buildings.
```

**C. Sci-fi city**
```text
Create a photorealistic futuristic waterfront city viewed from [LOCATION]. Use large architectural elements in the foreground to frame distant layered towers and elevated bridges. Combine reflective glass, brushed and polished metal, warm interior lighting, planted terraces, and trees. Reflect the skyline in calm water. Balance cool blue ambient light with warm sunlight or amber interior light.
```

**D. Ruined urban area**
```text
Turn this area into a photorealistic damaged concrete building. Show broken floor slabs with irregular edges, exposed bent reinforcement, shattered windows, dangling cables, hanging debris, and rubble accumulated at the base of walls. Add water stains, dust, and soot in places where they would naturally collect. Light the exterior with an overcast gray-blue sky and add a few small warm lights inside.
```

**Rewrite pattern**
```text
Basic: "Make a realistic jungle with trees and a path."
Upgraded: "Make a humid rainforest at early morning. Frame the eye-level view with ferns on the left and right and an overhead leafy branch. Line a gravel-and-soil path with buttressed trees, hanging vines, and mossy rocks. Send diagonal sunlight through the canopy into thin mist, and fade distant trees into blue-green haze."
```

### Lighting and volumetrics
```text
Relight the current scene for [TIME]. Set the main light to [SUN/MOON] coming from [DIRECTION], color [COLOR], casting consistent soft-edged shadows. Add indirect light bounced from nearby surfaces and darken crevices and contact points with ambient occlusion. Add height-based fog that is denser near the ground and in the distance. Where light passes through [CANOPY/WINDOWS/SMOKE], add subtle volumetric shafts that remain consistent as the camera moves. Keep gameplay-critical areas readable.
```

```text
Add switchable weather and time-of-day presets: clear day, dusk, clear night, haze, rain, and storm. When the preset changes, update the sky, sun or moon, ambient light, fog density and color, artificial lights, surface wetness, and reflections together. During rain, add visible rain streaks, ripples in puddles, darkened wet ground, and broken reflections of streetlights and signs. During storms, use heavier gray clouds, angled rain, and reduced visibility. Transition smoothly between presets.
```

```text
Night lighting pass: use a deep blue twilight or night sky with a subtle gradient near the horizon. Illuminate landmarks with warm uplights. Light only a varied portion of building windows, with slight differences in brightness and color temperature. Add pools of light around street lamps and storefronts, and let those lights reflect on wet roads and water. Turn on artificial lighting gradually at dusk.
```

### PBR materials and surface wear
```text
Review every major material in this scene. Replace uniform colors and uniform gloss with physically based materials at consistent real-world texture scale. Use non-metallic values for stone, wood, soil, fabric, and plastic, and metallic values only for bare metal. Vary roughness across each surface. Blend terrain layers with irregular edges, and break up texture tiling with variation in color, scale, and detail.
```

```text
Add localized, believable wear. Put moss and dampness in shaded crevices and on the north-facing or upper surfaces of rocks; collect dirt and fallen leaves along wall bases and path edges; darken surfaces where water runs; wear paint off exposed metal edges; and put rust near joints and scratches. Keep heavily used areas different from sheltered areas. Do not cover every surface with the same amount of grime.
```

```text
First-person object pass: rebuild the held [WEAPON/TOOL] with separate materials for matte polymer, painted metal panels, bare metal edges, screws, vents, glass, and small emissive displays. Add fabric folds, stitching, and creases to the gloves. Light the hands and object with the same lights as the surrounding scene, and add subtle contact shadows between fingers and the object.
```

```text
Character and creature pass: match the detail level of [CHARACTER/CREATURE] to the surrounding environment. Add skin or scale detail with pores, wrinkles, scars, and color variation; use subtle subsurface scattering on skin; group hair or fur into natural strands; and give eyes wet highlights. Make feet and objects sit firmly on the ground with contact shadows. Avoid smooth plastic skin and distorted anatomy.
```

```text
Water pass: make [RIVER/PUDDLES/OCEAN] respond to the sky and surrounding lights. Use darker water where it is deep, lighter color in shallow areas, small animated ripples, and reflections that stretch and break up with the waves. Add wet, darker edges where water meets land.
```

### Camera and post-processing
```text
Gameplay camera and post-processing: use an eye-level [70–85] degree field of view for first-person gameplay. Apply filmic tone mapping, natural exposure, anti-aliasing, and a restrained color grade that preserves the scene's warm and cool contrast. Limit bloom to emissive lights and bright reflections. Keep the full gameplay view sharp enough to read enemies and paths. Add a separate optional "Film look" setting with slightly stronger grading, subtle vignette, and fine grain. Keep UI minimal and place essential information at the screen edges or on in-world displays.
```

```text
Cinematic cutscene: [SHOT DESCRIPTION]. Use a [24–35 mm wide shot / 50–85 mm close-up], frame the subject with foreground [ELEMENT], and lead the eye toward [FOCAL POINT]. Use gentle [TRACKING/HANDHELD] camera movement and shallow depth of field only for close-ups. Maintain the same lighting direction, character appearance, and color grade across all shots.
```

### Combined scene prompt
```text
Build a photorealistic browser game in Three.js: [GAME CONCEPT] set in [ENVIRONMENT]. First establish the playable level, controls, collision, and camera. Then add detailed geometry at foreground, midground, and background scales, physically based materials with localized wear, directional [TIME OF DAY] lighting, soft shadows, ambient occlusion, atmospheric fog, and [WEATHER]. Use [WARM/COOL] light contrasted against [COOL/WARM] ambient tones. Prioritize detail on objects near the camera and on [LANDMARK/ENEMY]. Keep the HUD minimal. Target [60] FPS at [RESOLUTION] on [HARDWARE], using instancing, level of detail, and adjustable quality settings. Render and inspect screenshots before finishing.
```

### Iterative polish prompts
**Focused iteration**
```text
Work for [TIME BUDGET] only on improving the visual realism of [SPECIFIC AREA OR SYSTEM]. Keep iterating and improving until the time ends or the acceptance checks are met. Start by capturing baseline screenshots. Prioritize the most visible problems, make one category of change at a time, and recapture from the same camera positions. Do not change gameplay unless necessary.
```

**Side-by-side reference comparison**
```text
Use the attached reference images for lighting, material detail, color, and environmental density. Capture the current game from [CAMERA POSITION]. Create a side-by-side comparison and list the five largest visible differences in lighting, materials, geometry, atmosphere, and composition. Fix those differences in the game, recapture, and show the before and after. The game must still render in real time.
```

**Multi-condition visual check**
```text
Capture and inspect screenshots of [AREA] from the player's starting view, a close-up, and a wide view; repeat during day and night and during [RAIN/OTHER WEATHER]. Test desktop and [MOBILE/OTHER TARGET] if supported. Look for floating objects, intersecting geometry, repeated textures, flat materials, flickering shadows, overexposed bloom, crushed shadows, and unreadable gameplay elements. A build with no console errors is not sufficient. Fix the issues you see and report what changed.
```

**Performance-aware final pass**
```text
Measure frame rate and loading time in the upgraded scene. Preserve the visual quality of the foreground and focal landmarks while reducing cost in the distance through instanced vegetation, level of detail, texture compression, and lower-cost distant shadows. Add low, medium, and high graphics presets. Verify that all shaders compile and run correctly on [TARGET PLATFORMS], including Windows browsers if this is a web game.
```

**Rewrite pattern for any basic prompt**
```text
[BASIC SUBJECT]
→ specify location, time, and weather
→ specify camera and foreground/midground/background composition
→ specify light direction and two contrasting light colors
→ specify individual materials and where wear occurs
→ specify atmosphere and post-processing
→ specify what must remain unchanged for gameplay
→ require screenshot comparison and performance checks
```

## 4. Coverage Note

- Scanned all **297 bookmarks** returned by the main bookmarks timeline, across 3 pages (100, 100, and 97), until there were no more pages. 290 were posted between Dec 4 and Dec 28, 2026; 7 were older, the oldest from Apr 28, 2023.
- Listed all **24 bookmark folders**. None is dedicated to games or graphics. Fully read the newest folder, **2027**: 56 entries, of which 51 were not in the main timeline; 3 of those 51 could not be retrieved. This adds 48 readable posts, dated Dec 7–27, 2026.
- Opened the first page of five older folders: Great threads / Learning, Read later, Top h, BBD, and Retweet fuel (102 entries total). Those folder calls returned only post IDs, and their contents were not fetched. The remaining 18 folders, mostly personal, health, political, and business topics, were not opened.
- Two referenced posts in the main timeline were unavailable: one was not authorized and one was not found.
- Inspected 10 initial preview images, 4 additional images, and sampled frames from 4 videos, saved in `/workspace/bookmark-refs/`. Videos were sampled as still frames rather than watched in full. Most bookmarks were classified by their text, including long-post text and attached quoted posts, so a vaguely captioned post could have been missed.
- Author replies were checked for the main game posts and several cinematic posts. The creators of the main game posts did not share their original full prompts in the replies retrieved.
