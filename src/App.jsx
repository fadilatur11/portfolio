import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import Nav from './components/Nav.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import ProfileSection from './components/ProfileSection.jsx'
import Cv from './components/Cv.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { useReducedMotion } from './hooks/useReducedMotion.js'

export default function App() {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return undefined
    const lenis = new Lenis({
      lerp: 0.115,
      smoothWheel: true,
      anchors: true,
      autoRaf: true,
    })
    return () => lenis.destroy()
  }, [reduced])

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <ProfileSection />
        <Cv />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
