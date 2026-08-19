import { Shield, MapPin, Award, Phone } from './Icon'

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__trust">
          <span><Shield size={14} /> Licensed &amp; Insured</span>
          <span><MapPin size={14} /> Serving North Carolina</span>
          <span><Award size={14} /> 30+ Years of Craft</span>
        </div>
        <a className="topbar__phone" href="tel:+19195550123" aria-label="Call us">
          <Phone size={15} /> (919) 555-0123
        </a>
      </div>
    </div>
  )
}
