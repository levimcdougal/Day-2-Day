import { Link } from 'react-router-dom'
import { Phone, MessageSquare, Mail } from 'lucide-react'
import logo from '../assets/logo.png'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <img src={logo} alt="Day 2 Day" className="footer-logo-img" />
            <p className="footer-tagline">
              Professional cleaning services you can trust. Making your space spotless so you can focus on what matters.
            </p>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><Link to="/services">Residential</Link></li>
              <li><Link to="/services">Commercial</Link></li>
              <li><Link to="/services">Airbnb</Link></li>
              <li><Link to="/services">Move In / Move Out</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <p>
              <Phone size={13} style={{ marginRight: 6, verticalAlign: 'middle' }} />
              216-565-5770<br />
              <MessageSquare size={13} style={{ marginRight: 6, verticalAlign: 'middle' }} />
              216-565-5770<br />
              <Mail size={13} style={{ marginRight: 6, verticalAlign: 'middle' }} />
              day2daycleaningservices@yahoo.com
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          &copy; {year} Day 2 Day. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
