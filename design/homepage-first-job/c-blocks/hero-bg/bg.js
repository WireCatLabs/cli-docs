(() => {
  const NAMES = [
    "Glowing cells", "Dot wave", "Wires to the hub", "Soft blobs", "Grain and light sweep",
    "Rings from the hub", "Falling messages", "Constellation", "Contour lines", "Blueprint scan",
  ]
  const FPS = { 9: 10 }
  const CANVAS = new Set([1, 2, 3, 6, 7, 8, 9])
  // Clock starts mid-cycle so the first frame and the reduced-motion frame already show the pattern.
  const T_OFFSET = 40
  const root = document.documentElement
  const hero = document.querySelector(".hero")
  const ring = document.querySelector(".hub-ring")
  const TEXT = [".hero h1", ".hero .sub", ".hero .needs", ".hero .actions", ".hero .trust"]
  const reduce = matchMedia("(prefers-reduced-motion: reduce)")
  const darkMq = matchMedia("(prefers-color-scheme: dark)")

  const layer = document.createElement("div")
  layer.className = "hbg"
  layer.setAttribute("aria-hidden", "true")
  layer.innerHTML = '<canvas class="hbg-c"></canvas><div class="hbg-css"><i></i><i></i><i></i></div><div class="hbg-veil"></div>'
  document.body.prepend(layer)
  const cv = layer.querySelector("canvas")
  const ctx = cv.getContext("2d")
  const veil = layer.querySelector(".hbg-veil")

  let W = 0, H = 0, mobile = false, hub = { x: 0, y: 0 }, col = {}, variant = 1, st = {}
  let onScreen = true, raf = 0, last = 0
  const t0 = performance.now()

  const rng = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const readColors = () => {
    const cs = getComputedStyle(root)
    const v = (n) => cs.getPropertyValue(n).trim().split(/\s+/).join(",")
    col = { a: v("--hbg-accent"), n: v("--hbg-ink"), k: parseFloat(cs.getPropertyValue("--hbg-k")) || 1 }
  }
  const A = (a) => `rgba(${col.a},${(a * col.k).toFixed(3)})`
  const N = (a) => `rgba(${col.n},${(a * col.k).toFixed(3)})`

  const init = {
    1: () => {
      const s = mobile ? 28 : 32, r = rng(7), cells = []
      for (let y = 0; y < H; y += s) for (let x = 0; x < W; x += s) {
        if (r() < 0.3) cells.push({ x, y, p: r() * 6.28, f: 0.15 + r() * 0.35 })
      }
      return { s, cells }
    },
    2: () => ({ s: mobile ? 18 : 22 }),
    3: () => {
      const r = rng(3), wires = [], n = mobile ? 9 : 16
      for (let i = 0; i < n; i++) {
        const side = i % 3
        const sx = side === 0 ? W * (0.45 + r() * 0.55) : side === 1 ? W + 10 : W * (0.35 + r() * 0.65)
        const sy = side === 0 ? -10 : side === 1 ? H * r() : H + 10
        const c1 = { x: sx + (hub.x - sx) * 0.15 + (r() - 0.5) * 220, y: sy + (hub.y - sy) * 0.6 }
        const c2 = { x: sx + (hub.x - sx) * 0.7, y: hub.y + (r() - 0.5) * 120 }
        wires.push({ p: [{ x: sx, y: sy }, c1, c2, hub], o: r() * 3, v: 0.08 + r() * 0.07 })
      }
      return { wires }
    },
    6: () => ({ max: Math.hypot(Math.max(hub.x, W - hub.x), Math.max(hub.y, H - hub.y)) }),
    7: () => {
      const r = rng(11), s = mobile ? 30 : 38, drops = []
      for (let x = s / 2; x < W; x += s) {
        const k = 2 + Math.floor(r() * 3), v = 10 + r() * 16
        for (let j = 0; j < k; j++) {
          drops.push({ x: x - 4 + r() * 8, y: r() * (H + 200), w: 6 + r() * 22, v, hot: r() < 0.12 })
        }
      }
      return { drops }
    },
    8: () => {
      const r = rng(5), n = mobile ? 26 : Math.min(70, Math.round((W * H) / 22000)), nodes = []
      for (let i = 0; i < n; i++) {
        nodes.push({ x: r() * W, y: r() * H, vx: (r() - 0.5) * 8, vy: (r() - 0.5) * 8, hot: r() < 0.15 })
      }
      return { nodes, d: mobile ? 110 : 150 }
    },
    9: () => ({ s: mobile ? 14 : 16 }),
  }

  const bez = (p, t) => {
    const u = 1 - t
    return {
      x: u * u * u * p[0].x + 3 * u * u * t * p[1].x + 3 * u * t * t * p[2].x + t * t * t * p[3].x,
      y: u * u * u * p[0].y + 3 * u * u * t * p[1].y + 3 * u * t * t * p[2].y + t * t * t * p[3].y,
    }
  }

  const draw = {
    1: (t) => {
      const { s, cells } = st
      ctx.beginPath()
      for (let x = 0.5; x < W; x += s) { ctx.moveTo(x, 0); ctx.lineTo(x, H) }
      for (let y = 0.5; y < H; y += s) { ctx.moveTo(0, y); ctx.lineTo(W, y) }
      ctx.strokeStyle = N(0.06)
      ctx.lineWidth = 1
      ctx.stroke()
      for (const c of cells) {
        const b = Math.max(0, Math.sin(t * c.f + c.p)) ** 10
        if (b < 0.02) continue
        ctx.fillStyle = A(0.2 * b)
        ctx.fillRect(c.x + 1.5, c.y + 1.5, s - 2, s - 2)
      }
    },
    2: (t) => {
      const { s } = st, buckets = [[], [], [], [], [], []]
      for (let y = s / 2; y < H; y += s) for (let x = s / 2; x < W; x += s) {
        const w = Math.sin((x * 0.55 + y) / 150 - t * 0.7) * 0.5 + 0.5
        buckets[Math.min(5, Math.floor(w ** 2 * 6))].push(x, y)
      }
      buckets.forEach((pts, k) => {
        const sz = 1.5 + k * 0.25
        ctx.fillStyle = k < 2 ? N(0.13) : A(0.1 + k * 0.07)
        ctx.beginPath()
        for (let i = 0; i < pts.length; i += 2) ctx.rect(pts[i] - sz / 2, pts[i + 1] - sz / 2, sz, sz)
        ctx.fill()
      })
    },
    3: (t) => {
      ctx.lineWidth = 1
      ctx.strokeStyle = N(0.11)
      ctx.beginPath()
      for (const w of st.wires) {
        const [a, b, c, d] = w.p
        ctx.moveTo(a.x, a.y)
        ctx.bezierCurveTo(b.x, b.y, c.x, c.y, d.x, d.y)
      }
      ctx.stroke()
      ctx.lineWidth = 2
      ctx.lineCap = "round"
      for (const w of st.wires) {
        const ph = (t * w.v + w.o) % 1.8
        if (ph > 1) continue
        for (let i = 0; i < 6; i++) {
          const q0 = ph - i * 0.012, q1 = q0 - 0.012
          if (q1 < 0) break
          const p0 = bez(w.p, q0), p1 = bez(w.p, q1)
          ctx.strokeStyle = A(0.7 * (1 - i / 6))
          ctx.beginPath()
          ctx.moveTo(p0.x, p0.y)
          ctx.lineTo(p1.x, p1.y)
          ctx.stroke()
        }
      }
    },
    6: (t) => {
      const { max } = st, gap = mobile ? 70 : 90, n = Math.ceil(max / gap) + 1
      ctx.lineWidth = 1
      for (let i = 0; i < n; i++) {
        const r = ((t * 9 + i * gap) % (n * gap))
        const fade = 1 - r / (n * gap)
        if (r < 4) continue
        ctx.strokeStyle = i % 3 === 0 ? A(0.26 * fade) : N(0.1 * fade)
        ctx.beginPath()
        ctx.arc(hub.x, hub.y, r, 0, 6.2832)
        ctx.stroke()
      }
    },
    7: (t) => {
      const span = H + 200
      for (const d of st.drops) {
        const y = ((d.y + t * d.v) % span) - 100
        ctx.fillStyle = d.hot ? A(0.32) : N(0.11)
        ctx.beginPath()
        ctx.roundRect(d.x - 2.5, y, 5, d.w, 2.5)
        ctx.fill()
      }
    },
    8: (t) => {
      const { nodes, d } = st, pos = nodes.map((n) => {
        const span = (v, m) => ((v % m) + m) % m
        return { x: span(n.x + n.vx * t, W), y: span(n.y + n.vy * t, H), hot: n.hot }
      })
      ctx.lineWidth = 1
      for (let i = 0; i < pos.length; i++) for (let j = i + 1; j < pos.length; j++) {
        const dist = Math.hypot(pos[i].x - pos[j].x, pos[i].y - pos[j].y)
        if (dist > d) continue
        const a = 1 - dist / d
        ctx.strokeStyle = pos[i].hot || pos[j].hot ? A(0.32 * a) : N(0.14 * a)
        ctx.beginPath()
        ctx.moveTo(pos[i].x, pos[i].y)
        ctx.lineTo(pos[j].x, pos[j].y)
        ctx.stroke()
      }
      for (const p of pos) {
        ctx.fillStyle = p.hot ? A(0.6) : N(0.28)
        ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3)
      }
    },
    9: (t) => {
      const { s } = st, cols = Math.ceil(W / s) + 1, rows = Math.ceil(H / s) + 1, f = new Float32Array(cols * rows)
      const cx = W * 0.72, cy = H * 0.35
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const x = i * s, y = j * s
        f[j * cols + i] = Math.sin(x * 0.0045 + t * 0.06) + Math.sin(y * 0.007 - t * 0.05 + 1.1) +
          0.8 * Math.sin((x + y) * 0.0032 + 2.3 + t * 0.03) + 0.9 * Math.cos(Math.hypot(x - cx, y - cy) * 0.006 - t * 0.08)
      }
      ctx.lineWidth = 1
      for (let L = -2.4; L <= 2.4; L += 0.4) {
        const major = Math.abs(Math.round(L * 10) % 12) === 0
        ctx.strokeStyle = major ? A(0.2) : N(0.08)
        ctx.beginPath()
        for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
          const a = f[j * cols + i], b = f[j * cols + i + 1], c = f[(j + 1) * cols + i + 1], d = f[(j + 1) * cols + i]
          const code = (a > L) | ((b > L) << 1) | ((c > L) << 2) | ((d > L) << 3)
          if (code === 0 || code === 15) continue
          const x = i * s, y = j * s, pts = []
          if ((a > L) !== (b > L)) pts.push(x + s * (L - a) / (b - a), y)
          if ((b > L) !== (c > L)) pts.push(x + s, y + s * (L - b) / (c - b))
          if ((d > L) !== (c > L)) pts.push(x + s * (L - d) / (c - d), y + s)
          if ((a > L) !== (d > L)) pts.push(x, y + s * (L - a) / (d - a))
          for (let k = 0; k + 3 < pts.length; k += 4) { ctx.moveTo(pts[k], pts[k + 1]); ctx.lineTo(pts[k + 2], pts[k + 3]) }
        }
        ctx.stroke()
      }
    },
  }

  const render = (now) => {
    ctx.clearRect(0, 0, W, H)
    draw[variant]?.((now - t0) / 1000 + T_OFFSET)
  }
  const frame = (now) => {
    raf = requestAnimationFrame(frame)
    const fps = FPS[variant] || (mobile ? 15 : 30)
    if (now - last < 1000 / fps) return
    last = now
    render(now)
  }
  const run = () => {
    cancelAnimationFrame(raf)
    raf = 0
    const active = onScreen && !document.hidden
    layer.classList.toggle("paused", !active)
    if (!CANVAS.has(variant)) return
    if (reduce.matches || !active) { render(t0); return }
    raf = requestAnimationFrame(frame)
  }

  const placeVeils = (lr) => {
    veil.replaceChildren(...TEXT.flatMap((sel) => [...document.querySelectorAll(sel)]).map((el) => {
      const r = el.getBoundingClientRect(), s = document.createElement("span")
      Object.assign(s.style, { left: `${r.left - lr.left}px`, top: `${r.top - lr.top}px`, width: `${r.width}px`, height: `${r.height}px` })
      return s
    }))
  }

  const layout = () => {
    H = Math.ceil(hero.getBoundingClientRect().bottom + scrollY + 120)
    layer.style.height = `${H}px`
    layer.style.setProperty("--hbg-h", `${H}px`)
    W = layer.clientWidth
    mobile = W < 760
    const dpr = Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.5)
    cv.width = Math.round(W * dpr)
    cv.height = Math.round(H * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const lr = layer.getBoundingClientRect(), rr = ring.getBoundingClientRect()
    hub = { x: rr.left + rr.width / 2 - lr.left, y: rr.top + rr.height / 2 - lr.top }
    // On mobile the hub is below the first screen, so lines and rings start from the top right corner instead.
    if (mobile && hub.y > innerHeight * 0.8) hub = { x: W * 0.92, y: 40 }
    placeVeils(lr)
    readColors()
    st = init[variant]?.() || {}
    run()
  }

  const ui = document.createElement("div")
  ui.className = "hbg-switch"
  ui.setAttribute("role", "group")
  ui.setAttribute("aria-label", "Background variant")
  ui.innerHTML = `<span>Background</span>${NAMES.map((n, i) => `<button type="button" title="${n}">${i + 1}</button>`).join("")}<output></output>`
  document.body.append(ui)
  const buttons = [...ui.querySelectorAll("button")]

  const select = (n, push) => {
    variant = n >= 1 && n <= 10 ? n : 1
    layer.dataset.bg = String(variant)
    layer.dataset.kind = CANVAS.has(variant) ? "canvas" : "css"
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i + 1 === variant)))
    ui.querySelector("output").textContent = `${variant}. ${NAMES[variant - 1]}`
    if (push) {
      const u = new URL(location.href)
      u.searchParams.set("bg", variant)
      history.replaceState(null, "", u)
    }
    layout()
  }
  buttons.forEach((b, i) => b.addEventListener("click", () => select(i + 1, true)))

  let rt = 0
  new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(layout, 120) }).observe(hero)
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run() }).observe(layer)
  document.addEventListener("visibilitychange", run)
  reduce.addEventListener("change", run)
  darkMq.addEventListener("change", () => { readColors(); run() })
  new MutationObserver(() => { readColors(); run() }).observe(root, { attributes: true, attributeFilter: ["class"] })
  document.fonts?.ready.then(layout)

  select(parseInt(new URLSearchParams(location.search).get("bg"), 10) || 1, false)
})()
