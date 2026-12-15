import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useTransform } from 'framer-motion'

// Match tools/orbit.cpp: ten shadow radii span the plate, with the focus at 68%.
function Flight({ scene }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!window.CanvasRenderingContext2D) return
    const ctx = el.getContext('2d')
    if (!ctx) return
    let frame,
      time = 0,
      previous = 0,
      active = false
    const size = () => {
      el.width = Math.min(1920, Math.round(el.clientWidth * devicePixelRatio))
      el.height = Math.round(el.width * 0.66667)
    }
    const random = Math.random
    const stars = Array.from({ length: 1850 }, () => ({
      x: random() * 10 - 6.8,
      y: random() * 6.66 - 3.33,
      z: random(),
      phase: random() * 6.28,
    }))
    const particles = Array.from({ length: 1300 }, () => ({
      a: random() * Math.PI * 2,
      b: random() - 0.5,
      s: random(),
      speed: 0.2 + 0.7 * random(),
    }))
    function draw(now) {
      if (!active) return
      frame = requestAnimationFrame(draw)
      if (now - previous < 21) return
      time += Math.min(50, now - previous) * 0.001
      previous = now
      const unit = el.width / 10
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, el.width, el.height)
      ctx.translate(el.width * 0.68, el.height * 0.5)
      ctx.scale(unit, unit)
      ctx.fillStyle = '#fff7e7'
      for (const { x, y, z, phase } of stars) {
        if (scene !== 2 && x * x + y * y < 1.24) continue
        ctx.globalAlpha = (0.56 + 0.44 * Math.sin(time * 1.4 + phase)) * z
        const radius = 0.003 + 0.011 * z ** 6
        const sx = x + 0.064 * Math.cos(time * 0.35 + phase) * z,
          sy = y + 0.052 * Math.sin(time * 0.4 + phase) * z
        ctx.fillRect(sx, sy, radius, radius)
        if (z > 0.986) {
          ctx.globalAlpha *= 0.42
          ctx.fillRect(sx - 0.018, sy + 0.005, 0.05, 0.003)
          ctx.fillRect(sx + 0.005, sy - 0.018, 0.003, 0.05)
        }
      }
      ctx.rotate(scene === 1 ? 0.348 : -0.384)
      ctx.strokeStyle = ['#ffb263', '#a4dbff', '#efbaff'][scene]
      for (const { a, b, s, speed } of particles) {
        const t = a + time * speed
        const sin = Math.sin(t),
          cos = Math.cos(t)
        const r = scene === 1 ? 2 + b * 1.27 : 1.15 + b * 0.38
        let x = r * cos,
          y = r * sin,
          dx = -sin,
          dy = cos
        if (scene === 0 && s < 0.72) {
          x = cos * 3.9
          if (sin < 0) continue
          y =
            0.1 +
            0.055 * Math.sqrt(0.4 + x * x) +
            b * (0.2 + 0.11 * x * x) +
            0.01 * Math.sin(x * 5 + a)
          dx = -1
          dy = (-0.055 * x) / Math.sqrt(0.4 + x * x) - b * 0.22 * x
        } else if (scene === 1) {
          y /= 4.7
          dy /= 4.7
          if (y < 0 && x * x + y * y < 1.25) continue
        } else if (scene === 2) {
          const distance = (time * speed * 0.38 + s * 4) % 3
          x = Math.cos(a) * distance
          y = Math.sin(a) * distance
          dx = Math.cos(a)
          dy = Math.sin(a)
        } else if (y < 0) y /= 0.93
        else y /= 1.13
        ctx.globalAlpha =
          (0.4 + 0.33 * Math.sin(time * 2 + a * 19)) * (1 - Math.abs(b) * 1.5)
        ctx.lineWidth = 0.002 + speed * 0.006
        const tail = 0.013 + 0.07 * s ** 4
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x + dx * tail, y + dy * tail)
        ctx.stroke()
      }
    }
    size()
    const io = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (active) frame = requestAnimationFrame(draw)
    })
    io.observe(el)
    window.addEventListener('resize', size)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', size)
    }
  }, [scene])
  return <canvas ref={ref} />
}

export default function Orbit({ scene, reduced, progress }) {
  const sky = useRef(null)
  const scale = useTransform(progress, [0, 0.38, 0.8, 1], [1, 1.23, 2.4, 4])
  const rotate = useTransform(progress, [0, 1], [0, 24])
  const opacity = useTransform(progress, [0, 0.5, 0.94], [1, 1, 0])
  useEffect(() => {
    if (reduced) return
    function move(e) {
      if (scrollY > innerHeight || e.pointerType !== 'mouse') return
      sky.current.style.translate =
        (e.clientX / innerWidth - 0.5) * -36 +
        'px ' +
        (e.clientY / innerHeight - 0.5) * -30 +
        'px'
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [reduced])
  return (
    <motion.div
      className="orbit"
      aria-hidden="true"
      ref={sky}
      style={reduced ? {} : { scale, rotate, opacity }}
    >
      <AnimatePresence>
        <motion.div
          className="plate"
          key={scene}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img
            alt=""
            fetchPriority="high"
            src={'/img/scene/orbit-' + scene + '.webp'}
          />
          {!reduced && <Flight scene={scene} />}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
