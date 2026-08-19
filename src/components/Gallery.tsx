import { motion } from 'motion/react'
import { asset } from '../lib/asset'

const ease = [0.22, 1, 0.36, 1] as const

// Mix of real Smith House Painting jobs + generated supporting visuals.
const items = [
  {
    src: asset('/finished-wide.jpeg'),
    title: 'Modern Navy Farmhouse',
    loc: 'Wake County, NC',
    tag: 'Exterior',
    cls: 'gi-col-7 gi-row-3 gi-feature'
  },
  {
    src: asset('/finished-front.jpeg'),
    title: 'Cedar &amp; Stone Entry',
    loc: 'Wake County, NC',
    tag: 'Exterior',
    cls: 'gi-col-5 gi-row-2'
  },
  {
    src: asset('/gen-kitchen.png'),
    title: 'Kitchen Cabinet Refinish',
    loc: 'Raleigh, NC',
    tag: 'Cabinets',
    cls: 'gi-col-5'
  },
  {
    src: asset('/detail-navy.jpeg'),
    title: 'Custom Trim Work',
    loc: 'Board &amp; Batten · Sage',
    tag: 'Detail',
    cls: 'gi-col-4'
  },
  {
    src: asset('/in-progress-wide.jpeg'),
    title: 'Prep &amp; Protect',
    loc: 'In progress',
    tag: 'Process',
    cls: 'gi-col-4 gi-row-2'
  },
  {
    src: asset('/in-progress-ladder.jpeg'),
    title: 'Hand-rolled Siding',
    loc: 'In progress',
    tag: 'Process',
    cls: 'gi-col-4 gi-row-2'
  },
  {
    src: asset('/gen-cottage.png'),
    title: 'Sage Cottage Refresh',
    loc: 'Chapel Hill, NC',
    tag: 'Exterior',
    cls: 'gi-col-4'
  },
  {
    src: asset('/gen-interior.png'),
    title: 'Interior Repaint',
    loc: 'Cary, NC',
    tag: 'Interior',
    cls: 'gi-col-4'
  },
  {
    src: asset('/gen-commercial.png'),
    title: 'Storefront Repaint',
    loc: 'Durham, NC',
    tag: 'Commercial',
    cls: 'gi-col-4'
  }
]

const parent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } }
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } }
}

export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <motion.div
          className="gallery__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease }}
        >
          <span className="eyebrow">Recent work</span>
          <h2 className="section-title">A portfolio that speaks for itself.</h2>
          <p className="lead">
            From hand-rolled siding on a Wake County farmhouse to a downtown
            storefront repaint — every project below was finished by our team.
          </p>
        </motion.div>

        <motion.div
          className="gallery__grid"
          variants={parent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
        >
          {items.map(i => (
            <motion.figure
              key={i.title}
              className={`gallery__item ${i.cls}`}
              variants={item}
            >
              <img src={i.src} alt={i.title} loading="lazy" />
              <span className="gallery__tag">{i.tag}</span>
              <figcaption className="gallery__overlay">
                <div className="gallery__title" dangerouslySetInnerHTML={{ __html: i.title }} />
                <div className="gallery__loc" dangerouslySetInnerHTML={{ __html: i.loc }} />
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
