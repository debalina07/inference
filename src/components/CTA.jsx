import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

export default function CTA({
  title = 'Ready to get started?',
  text = 'Give your child the gift of digital literacy. Book a free demo class today.',
  buttonLabel = 'Book a free demo',
}) {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="cta-band">
          <span className="pill">🎓&nbsp; No fee · No commitment</span>
          <h2 style={{ marginTop: '1rem' }}>{title}</h2>
          <p>{text}</p>
          <Link to="/contact" className="btn btn-accent">
            {buttonLabel} <Icon name="arrow" size={18} className="arw" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
