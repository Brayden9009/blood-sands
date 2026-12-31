# Blood Sands graphics challenge

Blood Sands is a third-person Roman gladiator vs. zombie arena game, built with Three.js 0.179 and bundled with esbuild. It's playable today at https://blood-sands.apps.grok.bot.

## Your job
Make your own version of this game that looks as close to **photorealistic** as possible, in the spirit of GTA 6 and Assassin's Creed, while keeping it fully playable.

## Hard requirements (in priority order)
1. **It works.** It opens with one click in Chrome or Edge on a normal Windows PC with integrated graphics and no gaming GPU. Phone play is a bonus. It needs working controls, the 5-wave goal, a death/retry screen and a victory screen, and zero console errors.
2. **It runs smoothly** on that PC. Keep quality presets (Low/Medium/High) with auto-detection, and make Low genuinely smooth on Intel/AMD integrated GPUs.
3. **It looks as realistic as possible.** Better lighting, materials, characters, animation, post-processing and camera work. Use only free, properly licensed assets (CC0 or CC BY with credit), and list every asset's licence.

## How to run
```
npm install
npm start        # builds and serves public/ on http://localhost:3000
npm run portable # single-file HTML build
```

## Context
- docs/HANDOFF.md covers what works, what was tried and the known weak spots.
- docs/proof/ has the current screenshots and measured stats (Low: 138 draw calls, about 295K triangles).
- docs/photoreal-game-style-guide.md and docs/principles/ are the owner's reference style principles.
- ASSET-LICENSES.md lists the current asset licences. The zombie model is CC BY 4.0 by Vinish.Dev, and credit is required.

## Deliverable
Your version of the repo, or a fork or branch, plus a single playable HTML file. Include before/after screenshots, draw-call and triangle counts per preset, and an honest note on what is still not realistic.
