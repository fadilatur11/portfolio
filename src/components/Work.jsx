import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence, useIsPresent } from 'framer-motion'
import { featured, archivePreviews } from '../data/projects.js'
import MaskedHeading from './MaskedHeading.jsx'
import { Arrow, Stepper } from './Stepper.jsx'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { useTilt } from '../hooks/useTilt.js'
import { EXPO, revealProps } from '../lib/motion.js'

const collections = [
  { label: 'Featured', projects: featured },
  { label: 'Archive', projects: archivePreviews },
]

function ProjectImage({ project, direction, reduced }) {
  const [status, setStatus] = useState('loading')
  const present = useIsPresent()
  return (
    <motion.div
      className={
        'project-image project-image--' +
        (project.type ? project.num : 'archive')
      }
      aria-hidden={!present}
      inert={!present}
      initial={
        reduced
          ? false
          : {
              clipPath:
                direction > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)',
            }
      }
      animate={{ clipPath: 'inset(0 0% 0 0%)' }}
      exit={
        reduced
          ? undefined
          : { opacity: 0, transition: { delay: 0.44, duration: 0.24 } }
      }
      transition={{ ease: EXPO, duration: reduced ? 0 : 0.68 }}
    >
      {status === 'error' ? (
        <div className="failed-preview" role="alert">
          <p>Couldn’t load the preview for {project.name}.</p>
          <button onClick={() => setStatus('loading')}>Try again</button>
        </div>
      ) : (
        <>
          {status === 'loading' && (
            <span role="status" className="loading">
              Loading preview…
            </span>
          )}
          <img
            className={status}
            alt={project.title || project.name}
            src={project.img}
            loading="lazy"
            decoding="async"
            draggable={false}
            onLoad={() => setStatus('ready')}
            onError={() => setStatus('error')}
          />
        </>
      )}
    </motion.div>
  )
}

export default function Work() {
  const [collection, setCollection] = useState(0)
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const reduced = useReducedMotion()
  const index = useRef(null)
  const touch = useRef(null)
  const tilt = useTilt({ maxTilt: 2.5, glow: false, parallax: 0 })
  const { projects } = collections[collection]
  const project = projects[active]

  // The mobile index scrolls independently. Keep its selection on screen
  // without shifting the document or interrupting vertical swipe gestures.
  useEffect(() => {
    const list = index.current
    const row = list.children[active]
    if (list.scrollWidth > list.clientWidth) {
      list.scrollTo({
        left: row.offsetLeft + (row.clientWidth - list.clientWidth) / 2,
        behavior: reduced ? 'instant' : 'smooth',
      })
    }
  }, [active, collection, reduced])

  function select(number, step) {
    setDirection(step ?? (number > active ? 1 : -1))
    setActive((number + projects.length) % projects.length)
  }

  function navigate(event) {
    const { key } = event
    if (
      ![
        'ArrowRight',
        'ArrowDown',
        'ArrowLeft',
        'ArrowUp',
        'Home',
        'End',
      ].includes(key)
    )
      return
    event.preventDefault()
    const next =
      key === 'Home'
        ? 0
        : key === 'End'
          ? projects.length - 1
          : active + (['ArrowRight', 'ArrowDown'].includes(key) ? 1 : -1)
    select(next)
    if (index.current.contains(event.target)) {
      const row =
        index.current.children[(next + projects.length) % projects.length]
      row.querySelector('button').focus()
    }
  }

  function swipe(event) {
    if (!touch.current) return
    const dx = event.changedTouches[0].clientX - touch.current.clientX
    const dy = event.changedTouches[0].clientY - touch.current.clientY
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4)
      select(active + (dx < 0 ? 1 : -1))
    touch.current = null
  }

  return (
    <section id="work" className="work" aria-label="Portfolio">
      <header className="work-head">
        <MaskedHeading
          className="work-title display"
          lines={['Selected work']}
        />
        <div
          className="collections"
          role="group"
          aria-label="Project collection"
        >
          {collections.map(({ label, projects }, i) => (
            <button
              key={label}
              aria-pressed={collection === i}
              onClick={() => {
                if (collection === i) return
                setDirection(i > collection ? 1 : -1)
                setCollection(i)
                setActive(0)
              }}
            >
              {label} <sup>{String(projects.length).padStart(2, '0')}</sup>
            </button>
          ))}
        </div>
      </header>
      <div className="gallery" onKeyDown={navigate}>
        <ol
          ref={index}
          className="project-index"
          aria-label={collections[collection].label + ' projects'}
        >
          {projects.map((item, i) => (
            <li key={item.name}>
              <button
                aria-pressed={i === active}
                aria-controls="project-preview"
                onClick={() => select(i)}
              >
                <span className="number">{item.num}</span>
                <span>{item.name}</span>
                {active === i && (
                  <motion.i
                    layoutId={reduced ? undefined : 'pointer'}
                    transition={{ duration: 0.38, ease: EXPO }}
                  >
                    <Arrow />
                  </motion.i>
                )}
              </button>
            </li>
          ))}
        </ol>
        <motion.div
          id="project-preview"
          {...revealProps(reduced, { y: 38 })}
          onTouchStart={(e) => {
            touch.current = e.touches.length === 1 ? e.touches[0] : null
          }}
          onTouchCancel={() => {
            touch.current = null
          }}
          onTouchEnd={swipe}
        >
          <div className="project-frame" ref={tilt.ref}>
            <div className="screen">
              <AnimatePresence initial={false}>
                <ProjectImage
                  key={project.img}
                  project={project}
                  reduced={reduced}
                  direction={direction}
                />
              </AnimatePresence>
            </div>
          </div>
          <div className="project-caption">
            <div aria-live="polite" aria-atomic="true">
              <div key={project.name}>
                <h3>{project.name}</h3>
                {project.type && (
                  <p className="project-type">
                    {project.type} · {project.year}
                  </p>
                )}
                {project.desc && <p className="case-desc">{project.desc}</p>}
              </div>
            </div>
            <Stepper
              name="project"
              index={active}
              count={projects.length}
              onChange={select}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
