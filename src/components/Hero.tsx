import { motion } from 'motion/react'
import { ArrowRight, Phone, Check } from './Icon'
import { asset } from '../lib/asset'

const ease = [0.22, 1, 0.36, 1] as const

const parent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } }
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <motion.div
          className="hero__copy"
          variants={parent}
          initial="hidden"
          animate="show"
        >
          <motion.span className="eyebrow hero__overline" variants={item}>
            Residential &amp; Commercial · North Carolina
          </motion.span>

          <motion.h1 className="hero__title" variants={item}>
            Painting &amp; remodeling<br />
            that <span className="accent">lasts a lifetime.</span>
          </motion.h1>

          <motion.p className="hero__sub" variants={item}>
            For over three decades, Smith House Painting and Remodeling has
            transformed homes and businesses across the Carolinas. Licensed,
            insured, and obsessed with the kind of finish that survives every season.
          </motion.p>

          <motion.div className="hero__actions" variants={item}>
            <a className="btn" href="#contact">
              Get a Free Estimate <ArrowRight className="arrow" />
            </a>
            <a className="hero__phone-pill" href="tel:+19195550123">
              <Phone size={18} /> (919) 555-0123
            </a>
          </motion.div>

          <motion.div className="hero__chips" variants={item}>
            <span><Check size={16} /> Free on-site estimates</span>
            <span><Check size={16} /> Satisfaction guaranteed</span>
            <span><Check size={16} /> Fully insured crews</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.15 }}
        >
          <video
            className="hero__video"
            src={asset('/hero-video.mp4')}
            poster={asset('/finished-front.jpeg')}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Cinematic footage of Smith House Painting finishing a navy farmhouse exterior"
          />
          <motion.div
            className="hero__badge"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease, delay: 0.9 }}
          >
            <div className="hero__badge-num">30+</div>
            <div className="hero__badge-label">Years transforming the Carolinas</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
