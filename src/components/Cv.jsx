import { motion } from 'framer-motion'
import { Arrow } from './Stepper.jsx'
import { site } from '../data/site.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { revealProps } from '../lib/motion.js'

export default function Cv() {
  const reduced = useReducedMotion()
  return (
    <section id="cv" className="cv">
      <motion.a
        href={site.cv}
        target="_blank"
        rel="noreferrer"
        {...revealProps(reduced)}
      >
        <span className="cv-word">
          <span>Curriculum</span> Vitae
        </span>
        <span className="cv-action">
          Open PDF <Arrow angle={-45} />
        </span>
        <span className="sr-only">Opens in a new tab</span>
      </motion.a>
    </section>
  )
}
