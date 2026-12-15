import { motion } from 'framer-motion'
import Sculpture from './Sculpture'
import MaskedHeading from './MaskedHeading.jsx'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { revealProps } from '../lib/motion.js'

const skills = [
  'Backend development',
  'Fullstack applications',
  'AWS deployment',
  'API integrations',
  'CMS & POS systems',
  'AI-assisted development',
  'System analysis & planning',
]

export default function ProfileSection() {
  const reduced = useReducedMotion()
  return (
    <section className="profile" id="profile">
      <MaskedHeading
        className="profile-title display"
        lines={['From database', 'to deployment.']}
      />
      <motion.div className="bio" {...revealProps(reduced)}>
        <p>
          I am Fadilatur Rokhman, a fullstack developer with backend roots and
          more than four years of professional experience.
        </p>
        <p>
          I build web applications, business platforms, CMS and POS systems,
          transaction flows, and service integrations, and I deploy and run them
          on AWS.
        </p>
        <p>
          I use AI across my daily work to get routine tasks done faster,
          without lowering the bar on reliability, security, or maintainability.
        </p>
        <p>
          I am open to backend and fullstack roles where one person can own the
          path from the database to production.
        </p>
      </motion.div>
      <Sculpture reduced={reduced} />
      <motion.div className="skills" {...revealProps(reduced, { delay: 0.08 })}>
        <h3>Technical focus</h3>
        <ul>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
