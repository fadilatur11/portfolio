import { site } from '../data/site.js'
import { Arrow } from './Stepper.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        &copy; {new Date().getFullYear()} {site.name}
      </p>
      <a href="#top" className="footer-top">
        Back to top <Arrow angle={-90} />
      </a>
    </footer>
  )
}
