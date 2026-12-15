import { useEffect, useRef, useState } from 'react'
import { useScroll, useMotionValueEvent } from 'framer-motion'
import { site } from '../data/site'

const links = { top: 'Home', work: 'Work', profile: 'About', cv: 'Resume' }
const sections = [...Object.keys(links), 'contact']

function currentSection() {
  // Taller screens can show the CV and contact together at the scroll limit.
  if (
    window.scrollY > 0 &&
    window.scrollY + innerHeight >= document.documentElement.scrollHeight - 1
  ) {
    return window.location.hash === '#cv' ? 'cv' : 'contact'
  }
  return (
    sections.findLast(
      (id) =>
        document.getElementById(id)?.getBoundingClientRect().top <=
        Math.max(innerHeight * 0.24, 90),
    ) || 'top'
  )
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')
  const [scrolled, setScrolled] = useState(false)
  const nav = useRef(null)
  const trigger = useRef(null)
  const { scrollY } = useScroll()

  function update() {
    setActive(currentSection())
    setScrolled(window.scrollY > 36)
  }
  useMotionValueEvent(scrollY, 'change', update)
  useEffect(() => {
    update()
    const resize = () => {
      if (innerWidth > 760) setOpen(false)
      update()
    }
    window.addEventListener('resize', resize)
    window.addEventListener('hashchange', update)
    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('hashchange', update)
    }
  }, [])
  useEffect(() => {
    if (!open) return
    const outside = (event) => {
      if (!nav.current.contains(event.target)) setOpen(false)
    }
    const escape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <nav
      ref={nav}
      aria-label="Primary"
      className={scrolled || open ? 'solid' : ''}
      onClick={(event) => {
        if (event.target.closest('a')) setOpen(false)
      }}
    >
      <a className="monogram" href="#top" aria-label={site.name + ' home'}>
        <img width="48" height="31" alt="" src="/favicon.svg" />
      </a>
      <span className="availability">{site.availability}</span>
      <button
        className="menu"
        aria-label="Menu"
        aria-controls="links"
        aria-expanded={open}
        ref={trigger}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
      <div className={open ? 'links open' : 'links'} id="links">
        {Object.entries(links).map(([id, label]) => (
          <a
            href={'#' + id}
            key={id}
            aria-current={active === id ? 'location' : undefined}
          >
            {label}
          </a>
        ))}
      </div>
      <a
        className="talk"
        href="#contact"
        aria-current={active === 'contact' ? 'location' : undefined}
      >
        Let’s talk
      </a>
    </nav>
  )
}
