import { motion } from 'motion/react'
import { Brush, Home, Cabinet, Building, Layers, Fence, Check } from './Icon'

const ease = [0.22, 1, 0.36, 1] as const

const services = [
  {
    icon: <Home size={28} />,
    title: 'Interior Painting',
    desc: 'Walls, ceilings, trim and accent walls finished with precision. Premium low-VOC paints, perfect lines, zero mess.',
    items: ['Walls & ceilings', 'Trim & doors', 'Color consultation']
  },
  {
    icon: <Brush size={28} />,
    title: 'Exterior Painting',
    desc: 'Long-lasting weatherproof finishes engineered for Carolina humidity. Power wash, prep, paint, warranty.',
    items: ['Siding & stucco', 'Front doors & shutters', 'Decks & porches']
  },
  {
    icon: <Cabinet size={28} />,
    title: 'Cabinet Refinishing',
    desc: 'Transform your kitchen without a full remodel. Sand, prime, spray — factory-grade finish in days, not weeks.',
    items: ['Kitchen cabinets', 'Vanities & built-ins', 'Hardware install']
  },
  {
    icon: <Building size={28} />,
    title: 'Commercial Painting',
    desc: 'Offices, retail, restaurants and multi-family. After-hours scheduling so we never interrupt your operations.',
    items: ['Office interiors', 'Storefronts & branding', 'Multi-tenant exteriors']
  },
  {
    icon: <Layers size={28} />,
    title: 'Drywall &amp; Repair',
    desc: 'Holes, cracks, water damage, popcorn ceiling removal — we patch, texture and paint so the seam disappears.',
    items: ['Patching & texture', 'Ceiling restoration', 'Wallpaper removal']
  },
  {
    icon: <Fence size={28} />,
    title: 'Remodeling',
    desc: 'Kitchen and bath refresh, deck staining, fence work and full-room transformations led by a single point of contact.',
    items: ['Kitchen & bath', 'Decks & fences', 'Whole-room refresh']
  }
]

const parent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } }
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } }
}

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <motion.div
          className="services__header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease }}
        >
          <div>
            <span className="eyebrow">What we do</span>
            <h2 className="section-title" style={{ marginTop: 16 }}>
              Every surface, inside and out — done right the first time.
            </h2>
          </div>
          <p className="lead">
            Six core services. One team. From the first brush stroke to the final
            walkthrough, your project is handled by master craftsmen who have done
            this for decades.
          </p>
        </motion.div>

        <motion.div
          className="services__grid"
          variants={parent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {services.map(s => (
            <motion.div key={s.title} className="service" variants={item}>
              <div className="service__icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul className="service__list">
                {s.items.map(li => (
                  <li key={li}><Check size={15} /> {li}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
