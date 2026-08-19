import { motion } from 'motion/react'
import { Star } from './Icon'

const ease = [0.22, 1, 0.36, 1] as const

const reviews = [
  {
    quote:
      'Smith and his crew transformed our 90-year-old home from top to bottom. Every detail was perfect, every day they showed up on time, and the final price matched the estimate. The best contractor experience we have ever had.',
    name: 'Sarah & Mike Henderson',
    loc: 'Raleigh, NC',
    initials: 'SH'
  },
  {
    quote:
      'We hired Smith House Painting for our full exterior repaint and a kitchen cabinet refinish. The result looks like a brand-new house. Professional, responsive, and the warranty actually means something. Already booked them for our office.',
    name: 'Maria Torres',
    loc: 'Charlotte, NC',
    initials: 'MT'
  },
  {
    quote:
      'Quality, communication, and timeline — they delivered on all three. Their team treated our home with respect, cleaned up daily, and finished a week ahead of schedule. Worth every dollar.',
    name: 'Tom Henley',
    loc: 'Durham, NC',
    initials: 'TH'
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

export default function Testimonials() {
  return (
    <section id="reviews">
      <div className="container">
        <motion.div
          className="tests__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease }}
        >
          <span className="eyebrow">What clients say</span>
          <h2 className="section-title">Reviewed by the people who trusted us.</h2>
        </motion.div>

        <motion.div
          className="tests__grid"
          variants={parent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {reviews.map(r => (
            <motion.figure key={r.name} className="test" variants={item}>
              <div className="test__stars" aria-label="5 out of 5 stars">
                {[0,1,2,3,4].map(i => <Star key={i} size={18} />)}
              </div>
              <blockquote className="test__quote">{r.quote}</blockquote>
              <figcaption className="test__person">
                <span className="test__avatar">{r.initials}</span>
                <div>
                  <div className="test__name">{r.name}</div>
                  <div className="test__loc">{r.loc}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
