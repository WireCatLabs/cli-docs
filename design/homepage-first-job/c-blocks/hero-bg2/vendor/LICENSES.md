# Vendored libraries

All files were taken from the npm tarball (`npm pack --ignore-scripts`) on 2026-12-08. No CDN is used at runtime.
`bg2.js` loads each library only when its variant is chosen.

| Folder | Package | Version | Licence | Source | Files kept |
| --- | --- | --- | --- | --- | --- |
| `paper-shaders/` | `@paper-design/shaders` | 0.0.84 | Apache-2.0 (`LICENSE`, `NOTICE`) | https://github.com/paper-design/shaders | `esm/`: `shader-mount`, `shader-sizing`, `shader-utils`, `vertex-shader`, `get-shader-color-from-string`, `get-shader-noise-texture`, and the shaders `mesh-gradient`, `grain-gradient`, `dithering`, `metaballs`, `warp`, `smoke-ring` |
| `tsparticles/` | `@tsparticles/slim` | 4.6.0 | MIT (`LICENSE`) | https://github.com/tsparticles/tsparticles | `tsparticles.slim.bundle.min.js` (engine included) |
| `three/` | `three` | 0.134.0 | MIT (`LICENSE`) | https://github.com/mrdoob/three.js | `build/three.min.js` (Vanta needs r134 or close to it) |
| `vanta/` | `vanta` | 0.5.24 | MIT (`LICENSE.md`) | https://github.com/tengbao/vanta | `dist/vanta.fog.min.js` |

## Changes

- Paper Shaders: the ESM files in `paper-shaders/esm/` are unmodified. `paper-shaders/bundle.py` joins them into
  `paper-shaders.bundle.js` (one classic script that sets `window.PaperShaders`), so the prototype also opens from
  `file://`, where browsers block ES modules. Rebuild with `python3 bundle.py` after changing `esm/`. As the Apache
  licence asks, the NOTICE file ships next to the code.
- The aurora and threads shaders in `../bg2.js` are our own GLSL, mounted with Paper's `ShaderMount`.

## Considered and not used

- `ogl` (Unlicense: not MIT, Apache or BSD).
- react-bits backgrounds (MIT + Commons Clause): their code was not copied.
- Stripe's `minigl` / "whatamesh" (no clear licence: lifted from stripe.com).
- Unicorn Studio (a hosted embed: runtime CDN and an account).
- `shadergradient` (React and react-three-fiber).
- `granim` (MIT, but a 2D gradient that is too close to the round-1 baseline).
