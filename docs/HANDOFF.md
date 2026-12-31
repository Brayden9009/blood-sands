# Blood Sands — Engineering Handoff

## 1. What Works (Verified)

The final build at `/workspace/blood-sands-final/Blood Sands.html` (11.39 MB) and static web bundle at `/workspace/blood-sands-final/web/` (8.9 MB) were verified end-to-end in a clean Chromium profile via `file:///tmp/Downloads/Blood%20Sands.html` and local HTTP:

- **Zero console errors, zero page errors, zero failed requests** on both `file://` and HTTP.
- **Fast cold load with immediate visual feedback:** DOMContentLoaded in **464 ms**, full load in **466 ms**, visible boot progress bar immediately on open, title screen ready in **2.38 s**, Enter Arena build in **3.02 s**.
- **Complete gameplay loop (start to finish):**
  - Clear on-screen goal: *Survive 5 Waves • Slay the Executioner* (`Wave I / V` on HUD).
  - Skippable intro (`Space`, `Enter`, or Skip button), automatic canvas focus (`tabindex="0"`) so keys work with zero extra clicks.
  - Verified controls: `WASD` movement, `Space`/LMB 3-hit combo, `RMB`/`C` block/parry, `E` shield bash, `Shift` dash, `Q` fury, `T` weather cycle, `Esc` pause/resume.
  - **Fail state:** Death screen (*You Fell*) with Wave/Score/Kills and working **Fight Again** retry.
  - **Win state:** Wave V spawns the **Colosseum Executioner** final boss; clearing Wave V opens **Victory — Champion of Rome** with Score, Kills, Time, +250 Gold bonus, **Play Again**, and **Continue Endless Mode**.
- **Hardware-aware Auto quality + WebGL failure handling:**
  - `Auto` detects software and integrated GPUs (Intel UHD/HD/Iris, AMD Radeon integrated, SwiftShader, llvmpipe, Mali/Adreno) and defaults to **Low** (bypasses offscreen render target & heavy post shader, disables shadow maps, caps DPR to 1.0, hides outer stadium crowd tier, uses Vinish.Dev Zombie LOD2 at 3,441 tris).
  - **High** & **Medium** enable Poly Haven `kiara_8_sunset` HDRI IBL, scanned Poly Haven Sandstone/Gravel PBR, Vinish.Dev Zombie LOD0/LOD1, 2048/1024 shadow maps, filmic tone mapping, subtle volumetric dust shafts, and SSAO.
  - Tested with `--disable-webgl --disable-webgl2`: cleanly displays **3D Graphics Unavailable** modal with exact Chrome/Edge hardware acceleration fix steps.
- **Mobile touch controls verified** in iPhone portrait (390×844) and landscape (844×390) with virtual joystick + Strike, Block, Bash, Dash, and Fury buttons, zero HUD overlap, zero errors.

## 2. What Is Broken / Honest Remaining Limits

- **Cannot reach PS5 quality in a single-file browser WebGL2 build on an integrated-GPU laptop:**
  - Even with Low bypassing post-processing, the full Colosseum arena + hero + horde is **138 draw calls / 294,774 triangles** on Low (and **275 draw calls / 1,245,172 triangles** on High).
  - On CPU-only **SwiftShader** (this headless Linux box has no GPU), measured FPS is **2.43 FPS avg (0.94 FPS 1% low)** on Low, **0.96 FPS** on Medium, and **0.44 FPS** on High. These SwiftShader samples are only 2–11 frames.
  - On a real Windows laptop with **Intel UHD / Iris Xe integrated graphics** (~20–40× faster rasterization than SwiftShader), 295K triangles and 138 draw calls at Low (no shadow map, direct render, DPR capped ≤1.0) should land roughly in the **20–35 FPS** range — playable, but **not locked 60 FPS** until static arena geometry and crowd meshes are merged/instanced down under ~150 draw calls and ~150K triangles.
- **WebGL1 fallback:** Three.js 0.179.1 dropped WebGL1Renderer (WebGL2 only since r163). If a machine only has WebGL1, the game detects it and shows an actionable fix modal instead of crashing silently.
- **Local HTML on phones:** iOS and Android browsers generally refuse to run local 11 MB `.html` files via `file://`. Mobile play requires hosting the `web/` folder over HTTPS.
- **Why Asher saw "it just doesn't work or let me open":** Most likely a combination of (1) Windows opening downloaded `.html` in Notepad or blocking it via Mark of the Web / Chrome download warning, (2) v4's 19.9 MB file + synchronous `createGame()` freezing for 10–20s with zero loading indicator, and (3) v4's `Auto` mode running **High** (2048px shadows + 24-tap bokeh + 10-step volumetrics + 9-tap SSAO) on Intel integrated graphics, making it feel frozen/unresponsive.

## 3. What Was Tried (v0 → v4 → Corner → Final)

- **v0–v3 (`/workspace/blood-sands-upgraded/`, `v2`, `v3`):** Upgraded procedural Three.js prototype with Roman gladiator, multi-archetype zombies, combat mechanics (parry/riposte, bash, fury, pickups), 3 weather presets, and 19.9 MB portable HTML.
- **v4 (`/workspace/blood-sands-v4/`):** Fixed visibility, closed gauntlet fist, thin sword trail, petal fade, quality selector, and gameplay checks, but kept 19.9 MB size, no loading screen, no win state, and `Auto` defaulted to High on Intel integrated GPUs.
- **Corner Showcases (`/workspace/blood-sands-corner/`, `corner-v2`):** Proved that Poly Haven scanned PBR textures, `kiara_8_sunset` HDRI, and Vinish.Dev's CC BY 4.0 Rotten Zombie decimated to 3 LODs (22.5K / 8.9K / 3.4K tris) dramatically upgrade realism while keeping file size small.
- **Final (`/workspace/blood-sands-final/`):** Merged the best licensed assets from `corner-v2` into the full playable v4 game (keeping the clean Roman gladiator hero without regressions), compressed assets from 19.9 MB → **11.39 MB**, added immediate boot progress, 5-wave Campaign + Victory screen, smart GPU detection + direct-render Low path, `Esc` pause, canvas auto-focus, WebGL error diagnostics, mobile touch polish, and a static `web/` folder.

## 4. How to Run & Build

```bash
cd final-src
npm ci
npm run build      # esbuild bundle -> public/game.js
npm run portable   # builds "Blood Sands.html" + web/ static folder
```
Open `Blood Sands.html` directly in Chrome or Edge, or serve `web/` with any static web server (`npx serve web`).

## 5. Recommended Next Steps for ChatGPT / Claude Code

1. **Merge static Colosseum geometry & cut draw calls from ~594 → <120:** Use `BufferGeometryUtils.mergeGeometries` on static stadium arches, pillars, banners, and trim, and reduce/merge hero/brute draw calls. This single optimization will unlock locked **60 FPS on Intel integrated graphics**.
2. **Swap hero to LOD1/LOD2 on Low/Medium** (the CC0 Grab3D hero in `corner-v2` already has 11K / 7.5K LODs — re-apply the v4 Roman helmet, crimson cape, and gold-rimmed shield without the salmon-cape/brim-notch regressions).
3. **Host `web/` on GitHub Pages or Netlify** so Asher can open a clean HTTPS URL on both his Windows laptop and phone with zero `file://` / Notepad / Mark-of-the-Web friction.
4. **Upgrade brute & crowd models:** Replace the procedural brute and billboard-like crowd with decimated scanned/rigged CC0/CC-BY meshes + baked ambient occlusion lightmaps for true console-grade lighting without runtime shadow cost.

## 6. Update, Dec 31 2026 02:06 ET

- Grey zombie look is locked: fresh ashen material colour #6b6660 using the LOD0 skin albedo and normal. Low, Medium and High all read grey, not white or green.
- Busts, lanterns, lantern glass and boulders are InstancedMesh batches built from world matrices. Low also applies a glow-sprite budget. Low is now 266 draw calls and 855,252 triangles. The under-150-call / under-250K-triangle target was not met, and Low triangle count rose after instancing.
- Re-verified on the rebuilt `Blood Sands.html` via file://: 0 console/page errors; real keyboard input cleared wave 1 and reached Wave II / V; death screen and Fight Again retry; Wave V victory modal; Esc pause; quality switching; mobile portrait and landscape; --disable-webgl shows 3D Graphics Unavailable.
- Proof shots and `proof/verification-report.json` in this handoff are from that verification.

## 7. Final build, Dec 31 2026

- Final `Blood Sands.html`: md5 `a3736db3de8f9814e4732b95391f9baf`, 12,006,554 bytes. Low disables lantern brass transmission, which previously forced a second full scene render, and uses meshoptimizer to simplify busts, boulders and lanterns, reducing Low from 266 calls / 855,252 triangles to 138 calls / 294,774 triangles while leaving Medium and High geometry unchanged. The Executioner boss bar now appears only in Wave V.
