# Blood Sands - engineering handoff

## Status

Rebuilt renderer, arena, characters, animation and combat loop. Menus, HUD and audio come from the previous version.

Verified in headless Chromium against the packed `Blood Sands.html` over `file://`:

- Full run on Low, Medium and High by a scripted player: intro skip, death, Fight Again, five waves, Victory, Endless, pause, quality switch. Zero console or page errors. Low and High were won without god mode. On Medium the script lost three times (twice in wave 5), so its victory screen was reached with god mode on.
- Real keyboard and mouse input, pointer lock, touch joystick / look / attack, 3840x2160 photo export, and the message shown when WebGL is off.

**Not verified: frame rate on a real integrated GPU.** The build machine has no GPU.

## Numbers

| | Draw calls | Triangles |
|---|---|---|
| Previous version, Low (measured here) | 189-214 | 313K-323K |
| Previous version, High (its own report) | 275 | 1,245K |
| Now, Low (peak seen) | 28 | 219K |
| Now, Medium (peak seen) | 42 | 273K |
| Now, High (peak seen) | 40 | 366K |

Peaks are the highest of samples taken every 10 s of play at 1280x720 across several runs.

CPU software rendering, 1280x720 window, Low: previous 3.1 fps (drawing at 0.72 scale, no shadow map); now 4.5 fps at the same 0.72 scale, 3.0 fps at full scale. It is a relative comparison only and does not predict real-GPU fps. Game logic and animation take about 0.2 ms per frame on the build machine.

## What still is not realistic

- It is not GTA 6 or Assassin's Creed quality, and a browser file on integrated graphics will not be.
- The crowd is flat animated sprites; repeats and low detail show if you look up at the stands.
- No facial animation, hair, or cloth simulation. The skirt and rags follow the legs.
- Corpses play a fall animation; there is no ragdoll, and limbs can pass through shields, bodies and the ground slightly.
- Weapons do not stop on contact. Hits are sold with reaction, blood and sound.
- Undead share four body types. They vary in size and tint only.
- Arena light is baked at one sun angle. Dusk and Ash recolour it; shadows do not move.
- Sand does not deform; footprints and blood are decals.
- At native 4K the skin and stone textures run out of detail up close.

## Layout

- `main.js` menus, HUD, input. `audio.js` sound.
- `src/assets.js` loading. `src/render.js` presets (`TIERS`), weather, draw setup. `src/glsl.js` shaders.
- `src/anim.js` skeletal animation and IK. `src/game.js` rules, AI, camera, adaptive quality. `src/fx.js` blood, dust, decals.
- `production/art/` Blender / Python scripts that made `public/assets/`. They are kept as a record: paths point at the original work folder and the source downloads are not in the repo.

## Build and test

```bash
npm ci
npm run portable   # "Blood Sands.html" and web/
npm test           # also plays the packed game start to finish
```

## Next steps, by value

1. Play it on the target laptop. If Low is under 60 fps, lower its `cap` in `TIERS`.
2. Host `web/` over HTTPS for phones.
3. Replace nearest crowd rows with a few low-poly animated people.
4. Record licences for the title art and audio.
