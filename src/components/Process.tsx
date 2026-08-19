import { motion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1] as const

const steps = [
  {
    n: '01',
    title: 'On-Site Consult',
    desc: 'We come to your property, listen to what you want, and look at every surface that matters. No pressure, no upsell.'
  },
  {
    n: '02',
    title: 'Detailed Estimate',
    desc: 'A written quote that itemizes labor, materials, timeline and warranty — line by line. You see what you pay for.'
  },
  {
    n: '03',
    title: 'Expert Execution',
    desc: 'Master crews. Premium paints. Daily check-ins. We protect your space like it was our own and clean every night.'
  },
  {
    n: '04',
    title: 'Final Walkthrough',
    desc: 'We walk every room and every elevation with you. You only pay in full when you say the work is exactly right.'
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

export default function Process() {
  return (
    <section id="process">
      <div className="container">
        <motion.div
          className="process__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease }}
        >
          <span className="eyebrow">How we work</span>
          <h2 className="section-title">Four steps. Zero surprises.</h2>
        </motion.div>

        <motion.div
          className="process__steps"
          variants={parent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {steps.map(s => (
            <motion.div key={s.n} className="step" variants={item}>
              <div className="step__n">STEP {s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
