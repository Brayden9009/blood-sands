# Blood Sands Corner Showcase v2 — Asset Provenance & Licenses

All assets, libraries, and tools used in `blood-sands-corner-v2` are **100% free** with no accounts, paid tiers, or proprietary restrictions.

## Required Attribution (CC BY 4.0)

> **Rotten Zombie** by **Vinish.Dev** — [OpenGameArt.org](https://opengameart.org/content/zombie-character-model-rigged-and-animated), licensed under **CC BY 4.0** (https://creativecommons.org/licenses/by/4.0/). Modified: decimated into 3 LODs (22,459 / 8,865 / 3,441 tris), textures resized to 1024px WebP, and geometry compressed with meshoptimizer (`EXT_meshopt_compression`).

---

## Full Asset Table

| Asset | Local File(s) | Author / Creator | Source URL | License | Modifications |
|---|---|---|---|---|---|
| **Rotten Zombie (Rigged + 8 Animations)** | `zombie-lod0.glb`, `zombie-lod1.glb`, `zombie-lod2.glb`, `v4-zombie.glb` | **Vinish.Dev** | https://opengameart.org/content/zombie-character-model-rigged-and-animated | **CC BY 4.0** | Decimated 59,721 → 22,459 / 8,865 / 3,441 tris; 66 bones & 8 clips preserved; textures converted to 1024px WebP (LOD1/2 share LOD0 materials at runtime); meshopt compressed |
| **Armored Knight (Hero Gladiator Base)** | `hero-lod0.glb`, `hero-lod1.glb`, `hero-lod2.glb` | **Grab3D** | https://opengameart.org/content/armored-knight-rigged-and-animated | **CC0 1.0 (Public Domain)** | Decimated 46,704 → 25,686 / 11,208 / 7,504 tris; textures resized to 1024px WebP; meshopt compressed; paired with procedural Roman Murmillo helmet, crimson cape, and armored gauntlet fist |
| **Short Sword (Gladius)** | `opt-sword.glb` | **Grab3D** | https://opengameart.org/content/short-sword | **CC0 1.0 (Public Domain)** | Decimated 9,910 → 2,973 tris; 512px WebP; meshopt |
| **Tower Shield** | `opt-shield.glb` | **Grab3D** | https://opengameart.org/content/tower-shield | **CC0 1.0 (Public Domain)** | Decimated 14,104 → 3,948 tris; 512px WebP; meshopt |
| **Kite Shield (Arena Prop)** | `opt-kiteshield.glb` | **Poly Haven** (James Ray Cock / team) | https://polyhaven.com/a/kite_shield | **CC0 1.0 (Public Domain)** | Decimated 10,306 → 2,574 tris; 512px WebP; meshopt |
| **Marble Bust 01 (Roman Statues)** | `opt-bust.glb` | **Poly Haven** | https://polyhaven.com/a/marble_bust_01 | **CC0 1.0 (Public Domain)** | Decimated 17,456 → 5,934 tris; 512px WebP; meshopt |
| **Stone Fire Pit (Braziers)** | `opt-firepit.glb` | **Poly Haven** | https://polyhaven.com/a/stone_fire_pit | **CC0 1.0 (Public Domain)** | Decimated 3,887 → 2,137 tris; 512px WebP; meshopt |
| **Lantern 01** | `opt-lantern.glb` | **Poly Haven** | https://polyhaven.com/a/Lantern_01 | **CC0 1.0 (Public Domain)** | Decimated 33,902 → 5,240 tris; 512px WebP; meshopt |
| **Boulder 01** | `opt-boulder.glb` | **Poly Haven** | https://polyhaven.com/a/boulder_01 | **CC0 1.0 (Public Domain)** | Stripped split normals, welded, decimated 66,122 → 3,966 tris; 512px WebP; meshopt |
| **Kiara 8 Sunset HDRI** | `env-sunset-512.hdr` | **Greg Zaal / Poly Haven** | https://polyhaven.com/a/kiara_8_sunset | **CC0 1.0 (Public Domain)** | Resized from 1024×512 (1.47 MB) to 512×256 (380 KB) Radiance RGBE HDR |
| **Sandstone Blocks 05 PBR** | `wall-blocks-diff.webp`, `wall-blocks-nor.webp`, `wall-blocks-rough.webp` | **Poly Haven** | https://polyhaven.com/a/sandstone_blocks_05 | **CC0 1.0 (Public Domain)** | Converted to 1024px WebP (q=82) |
| **Gravel Concrete 03 PBR** | `arena-floor-diff.webp`, `arena-floor-nor.webp`, `arena-floor-rough.webp` | **Poly Haven** | https://polyhaven.com/a/gravel_concrete_03 | **CC0 1.0 (Public Domain)** | Converted to 1024px WebP (q=82) |
| **Sandstone Cracks PBR** | `pedestal-stone-diff.webp`, `pedestal-stone-nor.webp`, `pedestal-stone-rough.webp` | **Poly Haven** | https://polyhaven.com/a/sandstone_cracks | **CC0 1.0 (Public Domain)** | Converted to 512px WebP (q=82) |
| **Rust Coarse 01 PBR** | `iron-rust-diff.webp`, `iron-rust-nor.webp`, `iron-rust-rough.webp` | **Poly Haven** | https://polyhaven.com/a/rust_coarse_01 | **CC0 1.0 (Public Domain)** | Converted to 512px WebP (q=82) |
| **Baseline v4 PBR Textures** (Sandstone Bricks, Gravelly Sand, Linen) | `v4-wall-*.webp`, `v4-sand-*.webp`, `v4-linen-nor.webp` | **Poly Haven** (inherited from `blood-sands-v4`) | https://polyhaven.com/textures | **CC0 1.0 (Public Domain)** | Converted to WebP for baseline side-by-side comparison |

## Open-Source Libraries & Tools

- **Three.js 0.179.1** — MIT License (https://github.com/mrdoob/three.js)
- **meshoptimizer / MeshoptDecoder** — MIT License (https://github.com/zeux/meshoptimizer)
- **glTF-Transform** (offline build pipeline) — MIT License (https://github.com/donmccurdy/glTF-Transform)
- **esbuild** (bundler) — MIT License (https://esbuild.github.io)
