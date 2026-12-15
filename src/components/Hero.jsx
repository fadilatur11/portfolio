import { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { site } from '../data/site'
import { useReducedMotion } from '../hooks/useReducedMotion'
import Orbit from './Orbit'
import Ambience from './Ambience'
import { Arrow, Stepper } from './Stepper'

const scenes = ['Singularity', 'Blue Orbit', 'Supernova']

export default function Hero() {
  const [form, setForm] = useState(0)
  const reduced = useReducedMotion()
  const track = useRef(null)
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ['start start', 'end start'],
  })
  const opacity = useTransform(scrollYProgress, (p) => Math.max(0, 1 - p * 4))
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -220])
  const approach = useTransform(scrollYProgress, [0, 0.47], [0, 1])
  const visibility = useTransform(scrollYProgress, (p) =>
    p >= 0.25 ? 'hidden' : 'visible',
  )
  const exit = reduced ? {} : { opacity, y, visibility }
  return (
    <div ref={track} id="top" className="launch" data-scene={form}>
      <section className="hero">
        <Orbit scene={form} reduced={reduced} progress={approach} />
        <motion.div className="intro" style={exit}>
          <h1 aria-label={site.name}>
            {site.name.split(' ').map((word, line) => (
              <span key={word}>
                {Array.from(word).map((char, i) => (
                  <b
                    key={i}
                    style={{ animationDelay: line * 0.13 + i * 0.025 + 's' }}
                  >
                    {char}
                  </b>
                ))}
                {line === 1 && <i aria-hidden="true" />}
              </span>
            ))}
          </h1>
          <p className="role">{site.role}</p>
          <div className="actions">
            <a className="primary" href="#work">
              View selected work <Arrow angle={90} />
            </a>
            <a
              className="social"
              href={site.github}
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              <svg viewBox="0 0 24 24">
                <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.66-3.7-1.3-3.7-1.3-.5-1.27-1.23-1.61-1.23-1.61-1-.68.08-.67.08-.67 1.1.08 1.69 1.13 1.69 1.13.98 1.68 2.58 1.2 3.21.92.1-.71.39-1.2.7-1.47-2.44-.28-5-1.22-5-5.44 0-1.2.42-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.12a10.5 10.5 0 0 1 5.5 0c2.1-1.42 3.02-1.12 3.02-1.12.61 1.51.23 2.63.12 2.91.71.77 1.13 1.75 1.13 2.95 0 4.23-2.57 5.16-5.02 5.43.4.34.75 1.01.75 2.04v3.02c0 .3.2.64.76.53A11 11 0 0 0 12 1" />
              </svg>
            </a>
            <a
              className="social"
              href={site.linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <svg viewBox="0 0 24 24">
                <path
                  d="M4 2h16q2 0 2 2v16q0 2-2 2H4q-2 0-2-2V4q0-2 2-2M5 9v10h3V9zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6M10 9v10h3v-5c0-3 3.5-3 3.5 0v5h3v-6c0-5-5-5-6.5-2.7V9z"
                  fillRule="evenodd"
                />
              </svg>
            </a>
          </div>
        </motion.div>
        <motion.div
          className="base"
          style={reduced ? {} : { opacity, visibility }}
        >
          <Ambience scene={form} />
          <div className="scenes">
            <span aria-live="polite" aria-atomic="true">
              <span key={form}>{scenes[form]}</span>
            </span>
            <Stepper
              name="scene"
              index={form}
              count={scenes.length}
              onChange={(next) => setForm(next)}
            />
          </div>
        </motion.div>
      </section>
    </div>
  )
}
