import { motion } from 'framer-motion'
import MaskedHeading from './MaskedHeading.jsx'
import { site } from '../data/site.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { revealProps } from '../lib/motion.js'

export default function Contact() {
  const reduced = useReducedMotion()
  return (
    <section className="contact" id="contact">
      <MaskedHeading
        className="display"
        lines={['Hiring for backend', 'or fullstack?']}
      />
      <motion.a
        className="contact-email"
        href={'mailto:' + site.email}
        {...revealProps(reduced, { delay: 0.1 })}
      >
        {site.email}
      </motion.a>
      <div className="contact-meta">
        <p>{site.location}</p>
        <p className="availability">{site.availability}</p>
        <div className="contact-social">
          <a href={site.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
