# Blood Sands — Colosseum Survival (Final Portable Edition)

A self-contained 3D Roman Colosseum zombie-survival action game built with Three.js (WebGL 2).

## How to Open & Play on Windows (Chrome or Edge)

1. Download **`Blood Sands.html`** (about 14 MB).
2. **Double-click `Blood Sands.html`** to open it in **Google Chrome** or **Microsoft Edge**.
   - **If it opens as text in Notepad / VS Code instead of a browser:**
     Right-click `Blood Sands.html` → **Open with** → **Google Chrome** (or **Microsoft Edge**). Optionally check *"Always use this app to open .html files"*.
   - **If Windows blocks the downloaded file ("Mark of the Web" / SmartScreen):**
     Right-click `Blood Sands.html` → **Properties** → at the bottom of the **General** tab, check **Unblock** → click **Apply** and **OK**, then open it in Chrome or Edge.
   - **If Chrome/Edge shows "3D Graphics Unavailable" (WebGL 2 disabled):**
     1. Open `chrome://settings/system` (or `edge://settings/system`).
     2. Turn **ON** *"Use graphics acceleration when available"*, then click **Relaunch**.
     3. Re-open `Blood Sands.html`.

## Playing on a Phone (iOS / Android)

Mobile touch controls (virtual joystick, Strike, Block/Parry, Shield Bash, Dash, Fury) work in both portrait and landscape.
However, **iOS Safari / Files and Android Chrome generally cannot open local 14 MB `.html` files directly from Downloads** (they either show raw HTML text or block `file://` WebGL). To play on a phone, host the included **`web/`** folder on any free static host (GitHub Pages, Netlify Drop, Cloudflare Pages, or itch.io) and open the HTTPS link on your phone.

## Goal & Controls

- **Goal:** Survive **5 Waves** and defeat the **Colosseum Executioner** on Wave V to win (*Victory — Champion of Rome*), then optionally continue in Endless Mode.
- **Move:** `WASD` or Arrow Keys
- **Look:** Mouse (click the arena to capture it, `Esc` releases and pauses); drag on a phone
- **Strike (3-hit combo):** Left Mouse Button or `Space`
- **Block / Perfect Parry:** Right Mouse Button or `C`
- **Shield Bash (breaks shields):** `E`
- **Roll:** `Shift`
- **Fury Shockwave (when gold bar is full):** `Q`
- **Cycle Atmosphere (Golden Hour / Blood Dusk / Ash Storm):** `T`
- **Hide HUD:** `F`
- **Pause / Resume:** `Esc`
- **Graphics Quality:** Click `Graphics: Auto` on the title screen or in the Pause menu (`Auto`, `Low`, `Medium`, `High`). `Auto` automatically selects `Low` on integrated Intel/AMD laptop graphics and `High` on discrete GPUs.

## Build From Source

```bash
npm ci
npm run build      # bundles public/game.js
npm run portable   # builds "Blood Sands.html" (single-file) and web/ (static site)
```

## Presets

| | Low | Medium | High |
|---|---|---|---|
| Peak draw calls seen | 28 | 42 | 40 |
| Peak triangles seen | 219K | 273K | 366K |
| Render size cap | 1280x720 | 1600x900 | 2560x1440 |
| Character shadows | 1 tap, 1024 | 5 tap, 1536 | 10 tap, 2048 |
| Sun shafts, bloom, grade | off | on | on, more steps, plus contact shading |

Every preset keeps the path-traced arena lighting, because that is baked into textures. `Auto` starts Low on integrated graphics and adjusts render scale, then preset, from measured frame time.

## Licences

Every asset and its licence is in [ASSET-LICENSES.md](ASSET-LICENSES.md). Known limits and architecture are in [docs/HANDOFF.md](docs/HANDOFF.md).
