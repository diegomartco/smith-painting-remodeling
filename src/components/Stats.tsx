import { motion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1] as const

const stats = [
  { num: '30+', label: 'Years in business' },
  { num: '500+', label: 'Homes & businesses transformed' },
  { num: '5.0', label: 'Average client rating' },
  { num: '100%', label: 'Satisfaction guarantee' }
]

const parent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } }
}
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } }
}

export default function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <motion.div
          className="stats__grid"
          variants={parent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {stats.map(s => (
            <motion.div key={s.label} className="stat" variants={item}>
              <div className="stat__num">{s.num}</div>
              <div className="stat__label">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
