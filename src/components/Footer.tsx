import { Instagram, Facebook, Google } from './Icon'
import { asset } from '../lib/asset'

const areas = [
  'Raleigh', 'Durham', 'Cary', 'Chapel Hill',
  'Apex', 'Wake Forest', 'Holly Springs', 'Garner',
  'Morrisville', 'Asheville'
]

const services = [
  ['Interior Painting', '#services'],
  ['Exterior Painting', '#services'],
  ['Cabinet Refinishing', '#services'],
  ['Commercial Painting', '#services'],
  ['Drywall & Repair', '#services'],
  ['Remodeling', '#services']
]

const company = [
  ['About', '#about'],
  ['Process', '#process'],
  ['Gallery', '#gallery'],
  ['Reviews', '#reviews'],
  ['Free Estimate', '#contact']
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__brand">
              <img src={asset('/logo.jpeg')} alt="" className="footer__logo" />
              <div className="footer__brand-text">
                Smith House Painting
                <span className="footer__brand-sub">and Remodeling LLC</span>
              </div>
            </div>
            <p className="footer__desc">
              Residential and commercial painting and remodeling, serving
              North Carolina since the 1990s. Licensed, insured, and 100%
              satisfaction guaranteed on every project.
            </p>
          </div>

          <div>
            <h4>Services</h4>
            <ul>
              {services.map(([label, href]) => (
                <li key={label}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              {company.map(([label, href]) => (
                <li key={label}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Service Areas</h4>
            <ul>
              {areas.slice(0, 6).map(a => <li key={a}>{a}</li>)}
              <li style={{ color: 'var(--paper-quiet)', fontSize: 13 }}>+ {areas.length - 6} more</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <div>© {new Date().getFullYear()} Smith House Painting and Remodeling LLC · NC License #XXXXX</div>
          <div className="footer__social">
            <a href="https://instagram.com" aria-label="Instagram"><Instagram /></a>
            <a href="https://facebook.com" aria-label="Facebook"><Facebook /></a>
            <a href="https://google.com" aria-label="Google Reviews"><Google /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
