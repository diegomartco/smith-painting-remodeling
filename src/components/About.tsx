import { motion } from 'motion/react'
import { Check } from './Icon'
import { asset } from '../lib/asset'

const ease = [0.22, 1, 0.36, 1] as const

const features = [
  'Three decades of Carolinas craftsmanship',
  'Family-owned, family-operated',
  'Licensed and fully insured in NC',
  'Premium low-VOC paints by Sherwin-Williams &amp; Benjamin Moore',
  'Same lead craftsman from estimate to final coat',
  'Written warranty on every job we ship'
]

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about__inner">
        <motion.div
          className="about__image"
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, ease }}
        >
          <img src={asset('/gen-paintbrush.png')} alt="Macro detail of a Smith House Painting brushstroke on cedar trim. Detail of finished work — board and batten siding by Smith House Painting" />
        </motion.div>

        <motion.div
          className="about__body"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease }}
        >
          <span className="eyebrow">Our story</span>
          <h2 className="section-title">
            Three decades. One promise — done right.
          </h2>
          <p>
            Smith House Painting and Remodeling was founded by the Smith family
            in <strong>North Carolina</strong> over thirty years ago on a simple idea: <strong>treat every
            home like it's our own</strong>. That standard has carried us from
            painting porches in Raleigh to remodeling estates in Asheville.
          </p>
          <p>
            We're not a flip-a-job, drop-a-crew contractor. Our master painters
            have been with us for years. Our process is built around being
            <strong> punctual, honest, and uncompromising</strong> on finish quality.
            And we don't get paid in full until you tell us we earned it.
          </p>

          <ul className="about__features">
            {features.map(f => (
              <li key={f}>
                <Check size={18} />
                <span dangerouslySetInnerHTML={{ __html: f }} />
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
