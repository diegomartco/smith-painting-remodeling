import { motion } from 'motion/react'
import { ArrowRight, Phone } from './Icon'

const ease = [0.22, 1, 0.36, 1] as const

export default function CTA() {
  return (
    <section id="contact" className="cta">
      <div className="container">
        <motion.div
          className="cta__inner"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease }}
        >
          <div>
            <h2>Ready to start your project?</h2>
            <p className="cta__sub">
              Free on-site estimate within 48 hours. We bring color samples,
              answer every question, and leave you with a written quote — no
              pressure, no obligation.
            </p>
            <a className="cta__phone" href="tel:+19195550123">
              <Phone size={22} /> (919) 555-0123
            </a>
          </div>

          <motion.form
            className="form"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            onSubmit={(e) => {
              e.preventDefault()
              const data = new FormData(e.currentTarget)
              const name = data.get('name')
              const subject = encodeURIComponent(`Free estimate request — ${name || 'New lead'}`)
              const body = encodeURIComponent(
                `Name: ${data.get('name')}\nPhone: ${data.get('phone')}\nEmail: ${data.get('email')}\nService: ${data.get('service')}\n\nProject details:\n${data.get('message')}`
              )
              window.location.href = `mailto:hello@smithhousenc.com?subject=${subject}&body=${body}`
            }}
          >
            <h3>Get a free estimate</h3>

            <div className="form__row">
              <div className="field">
                <label htmlFor="f-name">Name</label>
                <input id="f-name" name="name" type="text" required autoComplete="name" placeholder="Your full name" />
              </div>
              <div className="field">
                <label htmlFor="f-phone">Phone</label>
                <input id="f-phone" name="phone" type="tel" required autoComplete="tel" placeholder="(919) 555-0123" />
              </div>
            </div>

            <div className="field">
              <label htmlFor="f-email">Email</label>
              <input id="f-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
            </div>

            <div className="field">
              <label htmlFor="f-service">Service needed</label>
              <select id="f-service" name="service" required defaultValue="">
                <option value="" disabled>Select a service…</option>
                <option>Interior Painting</option>
                <option>Exterior Painting</option>
                <option>Cabinet Refinishing</option>
                <option>Commercial Painting</option>
                <option>Drywall &amp; Repair</option>
                <option>Remodeling</option>
                <option>Not sure yet</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="f-message">Project details</label>
              <textarea id="f-message" name="message" placeholder="Tell us a little about the project…" />
            </div>

            <motion.button
              className="btn"
              type="submit"
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease }}
            >
              Request my free estimate <ArrowRight className="arrow" />
            </motion.button>

            <p className="form__legal">We reply within 24 hours. Your info stays with our team only.</p>
          </motion.form>
        </motion.div>
      </div>
    </section>
  )
}
