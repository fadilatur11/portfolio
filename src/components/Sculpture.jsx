import { useEffect, useRef } from 'react'

const { sin, cos, PI, hypot } = Math
const tau = 2 * PI

function curve(t) {
  const r = 2.1 + 0.54 * cos(5 * t)
  return [r * cos(t), r * sin(t), 1.2 * sin(5 * t)]
}

function geometry(count) {
  return Array.from({ length: count }, (_, i) => {
    const t = (tau * i) / count
    const [x, y, z] = curve(t)
    const [dx, dy, dz] = curve(t + 0.001).map((v, k) => v - [x, y, z][k])
    const h = hypot(dx, dy),
      l = hypot(h, dz)
    // Orthonormal frame around the curve tangent
    return [
      x,
      y,
      z,
      dy / h,
      -dx / h,
      (dx * dz) / (h * l),
      (dy * dz) / (h * l),
      -h / l,
    ]
  })
}

export default function Sculpture({ reduced }) {
  const canvas = useRef(null)
  useEffect(() => {
    const el = canvas.current
    if (!window.CanvasRenderingContext2D) return
    const ctx = el.getContext('2d')
    if (!ctx) return
    const mobile = innerWidth < 760
    const count = mobile ? 360 : 560,
      strands = mobile ? 82 : 124
    const frames = geometry(count)
    let seed = 24
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    const dust = Array.from({ length: 1050 }, () => [
      random(),
      random(),
      random(),
    ])
    const noise = Float32Array.from(
      { length: count * strands },
      () => random() ** 7,
    )
    let raf,
      time = 0,
      last = 0,
      x = 0,
      y = 0,
      mx = 0,
      my = 0,
      visible = true
    function pointer(e) {
      mx = (e.clientX / innerWidth - 0.5) * 0.65
      my = (e.clientY / innerHeight - 0.5) * 0.55
    }
    // Accumulate light directly in one buffer instead of issuing a canvas
    // drawing command for each particle. Bilinear weights smooth subpixel motion.
    let buffer, pixels
    function add(index, energy, r, g) {
      pixels[index] += 255 * energy
      pixels[index + 1] += g * energy
      pixels[index + 2] += r * energy
      pixels[index + 3] = 255
    }
    function splat(x, y, energy, r, g) {
      const ix = Math.floor(x),
        iy = Math.floor(y)
      const u = x - ix,
        v = y - iy
      const row = buffer.width * 4
      const index = iy * row + ix * 4
      add(index, energy * (1 - u) * (1 - v), r, g)
      add(index + 4, energy * u * (1 - v), r, g)
      add(index + row, energy * (1 - u) * v, r, g)
      add(index + row + 4, energy * u * v, r, g)
    }
    function resize() {
      el.width = el.height = Math.min(
        790,
        Math.round(el.clientWidth * Math.min(devicePixelRatio, 1.6)),
      )
      buffer = ctx.createImageData(el.width, el.height)
      pixels = buffer.data
      if (reduced) paint()
    }
    function paint() {
      const size = el.width,
        unit = size / 8.8
      pixels.fill(0)
      for (const [a, b, c] of dust) {
        splat(
          a * size + sin(time * c + a * 13) * unit * 0.18,
          b * size + cos(time * c + b * 9) * unit * 0.19,
          c ** 3 * 1.6,
          131,
          172,
        )
      }
      const pitch =
        0.24 * sin(time * 0.48) +
        y +
        (reduced ? 0 : scrollY / innerHeight) * 0.65
      const yaw = 0.32 * cos(time * 0.36) + x
      const roll =
        -0.44 +
        0.18 * sin(time * 0.34) +
        (reduced ? 0 : scrollY / innerHeight) * 0.45
      const ca = cos(pitch),
        sa = sin(pitch),
        cb = cos(yaw),
        sb = sin(yaw)
      const cr = cos(roll),
        sr = sin(roll)
      for (let i = 0; i < count; i++) {
        const t = (i * tau) / count
        const [px, py, pz, nx, ny, bx, by, bz] = frames[i]
        const twist = 3 * t + time * 0.55 + 0.45 * sin(6 * t - time)
        const radius = 0.74 + 0.11 * cos(6 * t - time * 0.85)
        for (let j = 0; j < strands; j++) {
          const a = (tau * j) / strands
          const n = noise[i * strands + j]
          const r = radius * (1 + 0.13 * sin(4 * a + t * 2) + n * 0.38)
          const u = r * cos(a + twist),
            v = r * sin(a + twist)
          const X = px + nx * u + bx * v,
            Y = py + ny * u + by * v,
            Z = pz + bz * v
          const rx = X * cb + Z * sb,
            rz = Z * cb - X * sb
          const ry = Y * ca - rz * sa,
            depth = Y * sa + rz * ca
          const scale = unit * (1 + depth * 0.045)
          const dx = size * 0.5 + (rx * cr - ry * sr) * scale
          const dy = size * 0.5 + (rx * sr + ry * cr + 0.22) * scale
          const glow = (0.5 + 0.5 * cos(5 * a + 2 * t - time * 1.2)) ** 3
          const light = Math.min(1, Math.max(0.07, 0.56 + depth * 0.19))
          const energy =
            light *
            (0.57 + 2.55 * glow) *
            (1 - n * 0.66) *
            (0.54 + light * 0.58)
          splat(dx, dy, energy, 15 + glow * 105, 78 + glow * 103)
        }
      }
      ctx.putImageData(buffer, 0, 0)
    }
    function draw(now) {
      if (!visible) return
      raf = requestAnimationFrame(draw)
      if (now - last < 15) return
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      time += dt
      x += (mx - x) * dt * 4
      y += (my - y) * dt * 4
      paint()
    }
    resize()
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduced) raf = requestAnimationFrame(draw)
    })
    observer.observe(el)
    window.addEventListener('resize', resize)
    if (!reduced) window.addEventListener('pointermove', pointer)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', pointer)
    }
  }, [reduced])
  return <canvas className="sculpture" aria-hidden="true" ref={canvas} />
}
