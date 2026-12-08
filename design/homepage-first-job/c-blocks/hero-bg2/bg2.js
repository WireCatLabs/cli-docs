(() => {
  const BASE = new URL(".", document.currentScript.src)
  const VENDOR = {
    paper: "vendor/paper-shaders/paper-shaders.bundle.js",
    particles: "vendor/tsparticles/tsparticles.slim.bundle.min.js",
    three: "vendor/three/three.min.js",
    fog: "vendor/vanta/vanta.fog.min.js",
  }
  const TEXT = [".hero h1", ".hero .sub", ".hero .needs", ".hero .actions", ".hero .trust"]
  // Paper's u_time is in ms of animation; starting mid-cycle makes the first and the reduced-motion frame look settled.
  const START_MS = 40000
  const root = document.documentElement
  const hero = document.querySelector(".hero")
  const reduce = matchMedia("(prefers-reduced-motion: reduce)")
  const darkMq = matchMedia("(prefers-color-scheme: dark)")

  const isDark = () => root.classList.contains("dark") || (darkMq.matches && !root.classList.contains("light"))
  const loaded = {}
  const load = (key) => loaded[key] ||= new Promise((resolve, reject) => {
    const s = document.createElement("script")
    s.src = new URL(VENDOR[key], BASE).href
    s.onload = resolve
    s.onerror = () => reject(new Error(`hero-bg2: cannot load ${VENDOR[key]}`))
    document.head.append(s)
  })

  const layer = document.createElement("div")
  layer.className = "hbg2"
  layer.setAttribute("aria-hidden", "true")
  layer.innerHTML = '<div class="hbg2-wash"><i></i><i></i><i></i></div><div class="hbg2-stage"></div><div class="hbg2-veil"></div>'
  document.body.prepend(layer)
  const veil = layer.querySelector(".hbg2-veil")
  let stage = layer.querySelector(".hbg2-stage")

  let W = 0, H = 0, mobile = false
  let variant = 1, effect = null, token = 0, onScreen = true, raf = 0, last = 0, clock = START_MS

  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).concat(1)
  const cols = (list) => list.map(hex)

  // Paper sizing uniforms; the vertex shader reads all of them, and a missing u_scale collapses the picture.
  const sizing = (o = {}) => {
    const s = { fit: 2, scale: 1, rotation: 0, offsetX: 0, offsetY: 0, originX: 0.5, originY: 0.5, ...o }
    return {
      u_fit: s.fit, u_scale: s.scale, u_rotation: s.rotation, u_offsetX: s.offsetX, u_offsetY: s.offsetY,
      u_originX: s.originX, u_originY: s.originY, u_worldWidth: 0, u_worldHeight: 0,
    }
  }

  const noise = () => {
    const img = window.PaperShaders.getShaderNoiseTexture()
    return img.decode().then(() => img)
  }

  // Our own GLSL for the aurora and wires variants, mounted with Paper's ShaderMount (no third-party shader code).
  const GLSL_HEAD = `#version 300 es
precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform vec4 u_colorBack;
uniform vec4 u_c1;
uniform vec4 u_c2;
uniform vec4 u_c3;
out vec4 fragColor;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) { float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a * vnoise(p); p *= 2.03; a *= .5; } return v; }
`
  const AURORA = `${GLSL_HEAD}
float curtain(vec2 uv, float aspect, float t, float base, float amp, float seed) {
  float x = uv.x * aspect;
  float y0 = base + amp * sin(x * 1.1 + t * 1.7 + seed) + .1 * (fbm(vec2(x * .7 + t + seed, t * .4)) - .5);
  float d = uv.y - y0;
  float a = d > 0. ? exp(-d * 5.) : exp(d * 38.);
  float rays = fbm(vec2(x * 7. + t * 2.2 + seed * 3., t * .6 + seed));
  return a * (.35 + .65 * rays);
}
void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float aspect = u_resolution.x / u_resolution.y;
  float t = u_time * .12;
  float a1 = curtain(uv, aspect, t, .74, .08, 0.);
  float a2 = curtain(uv, aspect, t * .8, .86, .05, 4.1) * .8;
  vec3 tint1 = mix(u_c1.rgb, u_c2.rgb, smoothstep(.1, .9, uv.x + .25 * sin(t * 2.)));
  vec3 col = mix(u_colorBack.rgb, tint1, clamp(a1, 0., 1.));
  col = mix(col, u_c3.rgb, clamp(a2, 0., 1.));
  fragColor = vec4(col, 1.);
}`
  const WIRES = `${GLSL_HEAD}
float wireY(float x, float fi, float t, float h) {
  float base = h * (.05 + fi * .095);
  return base + (26. + 14. * sin(fi * 2.3)) * sin(x * (.0021 + fi * .00023) + t * (.09 + fi * .011) + fi * 1.7)
    + 14. * sin(x * .0057 - t * (.13 + fi * .007) + fi * 4.1);
}
void main() {
  vec2 size = u_resolution / u_pixelRatio;
  vec2 p = vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y) / u_pixelRatio;
  float t = u_time;
  vec3 col = u_colorBack.rgb;
  for (int i = 0; i < 10; i++) {
    float fi = float(i);
    float y = wireY(p.x, fi, t, size.y);
    float slope = wireY(p.x + 1., fi, t, size.y) - y;
    float d = abs(p.y - y) / sqrt(1. + slope * slope);
    float line = 1. - smoothstep(.5, 1.5, d);
    float span = size.x + 600.;
    float head = fract(t * (.045 + fi * .008) + fi * .37) * span - 300.;
    float pulse = exp(-pow((p.x - head) / 90., 2.)) * step(p.x, head + 2.);
    col = mix(col, u_c1.rgb, line);
    col = mix(col, u_c2.rgb, clamp(line * pulse * 1.3 + exp(-d / 6.) * pulse * .35, 0., 1.));
  }
  fragColor = vec4(col, 1.);
}`

  const paper = (shader, opts) => async (el, dark) => {
    await load("paper")
    const P = window.PaperShaders
    const uniforms = { ...opts.uniforms(dark, P) }
    if (opts.noise) uniforms.u_noiseTexture = await noise()
    const dpr = Math.min(devicePixelRatio || 1, mobile ? 1 : 1.5) * (opts.res || 1)
    const mount = new P.ShaderMount(el, shader.startsWith("#version") ? shader : P[shader], uniforms, undefined, 0,
      START_MS, 1, Math.round(W * H * dpr * dpr))
    const speed = opts.speed
    return {
      frame: (ms) => mount.setFrame(START_MS + ms * speed),
      dispose: () => mount.dispose(),
    }
  }

  const V = [
    {
      name: "Mesh gradient (soft blobs, moving)", lib: "Paper Shaders",
      make: paper("meshGradientFragmentShader", {
        speed: 0.22, res: 0.5,
        uniforms: (dark) => ({
          u_colors: cols(dark ? ["#0a0a0a", "#0a0a0a", "#17184a", "#1f1840", "#101236"] :
            ["#ffffff", "#ffffff", "#dcdefc", "#ede6ff", "#e4ecff"]),
          u_colorsCount: 5, u_distortion: 0.85, u_swirl: 0.25, u_grainMixer: 0, u_grainOverlay: 0,
          ...sizing({ fit: 2 }),
        }),
      }),
    },
    {
      name: "Grain gradient", lib: "Paper Shaders",
      make: paper("grainGradientFragmentShader", {
        speed: 0.7, noise: true,
        uniforms: (dark) => ({
          u_colorBack: hex(dark ? "#0a0a0a" : "#ffffff"),
          u_colors: cols(dark ? ["#1a1c52", "#231b45", "#121433"] : ["#d9dbfb", "#ebe3ff", "#e6edff"]),
          u_colorsCount: 3, u_softness: 0.9, u_intensity: 0.25, u_noise: 0.18, u_shape: 1,
          ...sizing({ fit: 2, scale: 1.1 }),
        }),
      }),
    },
    {
      name: "Silk (warp)", lib: "Paper Shaders",
      make: paper("warpFragmentShader", {
        speed: 0.6, noise: true, res: 0.6,
        uniforms: (dark) => ({
          u_colors: cols(dark ? ["#0a0a0a", "#16173f", "#0a0a0a", "#1d1840"] : ["#ffffff", "#e2e3fd", "#ffffff", "#efe9ff"]),
          u_colorsCount: 4, u_proportion: 0.42, u_softness: 1, u_shape: 1, u_shapeScale: 0.12,
          u_distortion: 0.18, u_swirl: 0.55, u_swirlIterations: 8,
          ...sizing({ fit: 0, rotation: 24, scale: 1.2 }),
        }),
      }),
    },
    {
      name: "Dithering", lib: "Paper Shaders",
      make: paper("ditheringFragmentShader", {
        speed: 0.25,
        uniforms: (dark) => ({
          u_colorBack: hex(dark ? "#0a0a0a" : "#ffffff"),
          u_colorFront: hex(dark ? "#22245e" : "#d3d5fa"),
          u_shape: 2, u_type: 3, u_pxSize: 3,
          ...sizing({ fit: 0, scale: 0.9 }),
        }),
      }),
    },
    {
      name: "Metaballs (liquid)", lib: "Paper Shaders",
      make: paper("metaballsFragmentShader", {
        speed: 0.3, noise: true, res: 0.5,
        uniforms: (dark) => ({
          u_colorBack: hex(dark ? "#0a0a0a" : "#ffffff"),
          u_colors: cols(dark ? ["#15173f", "#1b163a", "#111330"] : ["#dcdefc", "#ebe4ff", "#e3ebff"]),
          u_colorsCount: 3, u_size: 0.85, u_count: 9,
          ...sizing({ fit: 2, scale: mobile ? 1.1 : 1.5, offsetX: mobile ? 0.15 : 0.28, offsetY: 0.1 }),
        }),
      }),
    },
    {
      name: "Smoke ring", lib: "Paper Shaders",
      make: paper("smokeRingFragmentShader", {
        speed: 0.5, noise: true, res: 0.6,
        uniforms: (dark) => ({
          u_colorBack: hex(dark ? "#0a0a0a" : "#ffffff"),
          u_colors: cols(dark ? ["#1d1f5c", "#271d50", "#172048"] : ["#d3d6fb", "#e3d9ff", "#d8e3ff"]),
          u_colorsCount: 3, u_thickness: 0.6, u_radius: 0.3, u_innerShape: 0.7, u_noiseScale: 3, u_noiseIterations: 6,
          ...sizing({ fit: 2, scale: mobile ? 1 : 1.3, offsetX: mobile ? 0.2 : 0.28, offsetY: mobile ? -0.25 : 0 }),
        }),
      }),
    },
    {
      name: "Aurora", lib: "own GLSL on Paper ShaderMount",
      make: paper(AURORA, {
        speed: 1, res: 0.5,
        uniforms: (dark) => ({
          u_colorBack: hex(dark ? "#0a0a0a" : "#ffffff"),
          u_c1: hex(dark ? "#22256e" : "#c9cdfa"), u_c2: hex(dark ? "#33226a" : "#ddd0ff"),
          u_c3: hex(dark ? "#1a2a58" : "#d3e0ff"),
        }),
      }),
    },
    {
      name: "Threads with signals", lib: "own GLSL on Paper ShaderMount",
      make: paper(WIRES, {
        speed: 1,
        uniforms: (dark) => ({
          u_colorBack: hex(dark ? "#0a0a0a" : "#ffffff"),
          u_c1: hex(dark ? "#23254f" : "#d3d5f5"), u_c2: hex(dark ? "#6a6ff0" : "#8b8ef0"),
        }),
      }),
    },
    {
      name: "Particle network", lib: "tsParticles slim", wash: true,
      make: async (el, dark) => {
        await load("particles")
        // tsParticles refuses plugins once a container exists, so the slim bundle registers only once per page.
        loaded.slim ||= window.loadSlim(window.tsParticles)
        await loaded.slim
        const still = reduce.matches
        const container = await window.tsParticles.load({
          id: "hbg2-particles", element: el,
          options: {
            fullScreen: { enable: false }, background: { color: "transparent" }, detectRetina: !mobile,
            fpsLimit: mobile ? 20 : 30, pauseOnBlur: true, pauseOnOutsideViewport: true,
            particles: {
              number: { value: mobile ? 30 : 80 },
              paint: { color: { value: dark ? "#6a6ff0" : "#9a9df2" } },
              color: { value: dark ? "#6a6ff0" : "#9a9df2" },
              opacity: { value: dark ? 0.6 : 0.5 }, size: { value: { min: 1.2, max: 2.6 } },
              links: { enable: true, distance: mobile ? 110 : 150, color: dark ? "#4a4ec8" : "#a9acf2", opacity: 0.55, width: 1 },
              move: { enable: !still, speed: 0.5, outModes: { default: "out" } },
            },
          },
        })
        return { dispose: () => container.destroy(), pause: () => container.pause(), play: () => container.play() }
      },
    },
    {
      name: "Fog", lib: "Vanta.js + three.js r134",
      make: async (el, dark) => {
        await load("three")
        await load("fog")
        const fx = window.VANTA.FOG({
          el, mouseControls: false, touchControls: false, gyroControls: false, minHeight: 200, minWidth: 200,
          highlightColor: dark ? 0x24277a : 0xffffff, midtoneColor: dark ? 0x14163f : 0xe6e0ff,
          lowlightColor: dark ? 0x1b1c4c : 0xcfd2fa, baseColor: dark ? 0x0a0a0a : 0xffffff,
          blurFactor: 0.65, speed: 1.1, zoom: 0.7, scale: 2, scaleMobile: 4,
        })
        // Vanta has no pause, so we stop and restart its own rAF loop.
        const stop = () => { cancelAnimationFrame(fx.req); fx.req = 0 }
        return {
          dispose: () => fx.destroy(),
          pause: stop,
          play: () => { if (!fx.req) fx.animationLoop() },
          still: () => requestAnimationFrame(() => requestAnimationFrame(stop)),
        }
      },
    },
  ]

  const tick = (now) => {
    raf = requestAnimationFrame(tick)
    const dt = now - last
    if (dt < 1000 / (mobile ? 20 : 30) - 2) return
    last = now
    clock += Math.min(dt, 100)
    effect?.frame?.(clock - START_MS)
  }

  const run = () => {
    cancelAnimationFrame(raf)
    raf = 0
    if (!effect) return
    const active = onScreen && !document.hidden && !reduce.matches
    if (effect.frame) {
      if (active) { last = performance.now(); raf = requestAnimationFrame(tick) }
      else effect.frame(clock - START_MS)
    } else if (reduce.matches && effect.still) {
      effect.still()
    } else if (active) effect.play?.()
    else effect.pause?.()
  }

  const placeVeils = (lr) => {
    veil.replaceChildren(...TEXT.flatMap((sel) => [...document.querySelectorAll(sel)]).map((el) => {
      const r = el.getBoundingClientRect(), s = document.createElement("span")
      Object.assign(s.style, { left: `${r.left - lr.left}px`, top: `${r.top - lr.top}px`, width: `${r.width}px`, height: `${r.height}px` })
      return s
    }))
  }

  const measure = () => {
    H = Math.ceil(hero.getBoundingClientRect().bottom + scrollY + 140)
    layer.style.height = `${H}px`
    W = layer.clientWidth
    mobile = W < 760
    placeVeils(layer.getBoundingClientRect())
  }

  const mount = async () => {
    const my = ++token
    effect?.dispose?.()
    effect = null
    cancelAnimationFrame(raf)
    const fresh = document.createElement("div")
    fresh.className = "hbg2-stage"
    stage.replaceWith(fresh)
    stage = fresh
    layer.classList.remove("ready", "fallback")
    const v = V[variant - 1]
    layer.toggleAttribute("data-wash", Boolean(v.wash))
    measure()
    try {
      const fx = await v.make(stage, isDark())
      if (my !== token) { fx.dispose?.(); return }
      effect = fx
      layer.classList.add("ready")
      run()
    } catch (err) {
      if (my !== token) return
      layer.classList.add("fallback")
      console.warn("hero-bg2: falling back to the static wash:", err.message)
    }
    window.__hbg2 = { variant, ready: layer.classList.contains("ready") }
  }

  const ui = document.createElement("div")
  ui.className = "hbg2-switch"
  ui.setAttribute("role", "group")
  ui.setAttribute("aria-label", "Background variant")
  ui.innerHTML = `<span>Background</span>${V.map((v, i) => `<button type="button" title="${v.name} (${v.lib})">${i + 1}</button>`).join("")}<output></output>`
  document.body.append(ui)
  const buttons = [...ui.querySelectorAll("button")]

  const select = (n, push) => {
    variant = n >= 1 && n <= V.length ? n : 1
    layer.dataset.bg = String(variant)
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i + 1 === variant)))
    ui.querySelector("output").textContent = `${variant}. ${V[variant - 1].name} · ${V[variant - 1].lib}`
    if (push) {
      const u = new URL(location.href)
      u.searchParams.set("bg", variant)
      history.replaceState(null, "", u)
    }
    mount()
  }
  buttons.forEach((b, i) => b.addEventListener("click", () => select(i + 1, true)))

  let rt = 0, lastW = 0
  new ResizeObserver(() => {
    clearTimeout(rt)
    rt = setTimeout(() => {
      const w = layer.clientWidth
      if (Math.abs(w - lastW) > 40 || (w < 760) !== mobile) { lastW = w; mount() }
      else measure()
    }, 150)
  }).observe(hero)
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run() }).observe(layer)
  document.addEventListener("visibilitychange", run)
  reduce.addEventListener("change", run)
  let dark = isDark()
  const themeChanged = () => { if (isDark() !== dark) { dark = isDark(); mount() } }
  darkMq.addEventListener("change", themeChanged)
  new MutationObserver(themeChanged).observe(root, { attributes: true, attributeFilter: ["class"] })

  lastW = layer.clientWidth
  select(parseInt(new URLSearchParams(location.search).get("bg"), 10) || 1, false)
})()
