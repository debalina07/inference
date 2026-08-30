import { Link } from 'react-router-dom'
import Brand from './Brand.jsx'
import Icon from './Icon.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Brand footer />
            <p className="footer-about">
              Making computer and AI education hands-on, CBSE-aligned and genuinely fun for
              students from Class 6 to 12.
            </p>
          </div>

          <nav aria-label="Footer">
            <h4>Explore</h4>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/classes">Classes</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/contact">Book a free demo</Link>
            </div>
          </nav>

          <div>
            <h4>Get in touch</h4>
            <div className="footer-contact">
              <a href="mailto:db.cts7@gmail.com"><Icon name="mail" size={16} /> &nbsp;db.cts7@gmail.com</a>
              <a href="tel:+918336925903"><Icon name="phone" size={16} /> &nbsp;+91 83369 25903</a>
              <span><Icon name="pin" size={16} /> &nbsp;Kolkata, West Bengal, India</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} Inference. All rights reserved.</span>
          <span>Built for curious minds.</span>
        </div>
      </div>
    </footer>
  )
}
