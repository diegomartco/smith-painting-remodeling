import { motion } from 'motion/react'
import { ArrowRight } from './Icon'
import { asset } from '../lib/asset'

const ease = [0.22, 1, 0.36, 1] as const

export default function Nav() {
  return (
    <motion.header
      className="nav"
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease }}
    >
      <div className="container nav__inner">
        <a href="#top" className="nav__brand">
          <img src={asset('/logo.jpeg')} alt="Smith House Painting and Remodeling" className="nav__logo" />
          <span className="nav__brand-text">
            <span className="nav__brand-name">Smith House Painting</span>
            <span className="nav__brand-sub">and Remodeling LLC</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#process">Process</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>

        <motion.a
          className="btn"
          href="#contact"
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2, ease }}
        >
          Free Estimate <ArrowRight className="arrow" />
        </motion.a>
      </div>
    </motion.header>
  )
}
