import { NavLink } from 'react-router-dom'
import { services, newsItems } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="brand mark-only">N</div>
          <p className="muted">
            NAgent blends maritime expertise with agentic AI to deliver faster, cleaner, and more
            predictable class decisions across the globe.
          </p>
        </div>
        <div>
          <h4>Navigate</h4>
          <div className="footer-links">
            <NavLink to="/home">Home</NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/news">News</NavLink>
            <NavLink to="/jobs">Careers</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>
        </div>
        <div>
          <h4>Flagship services</h4>
          <div className="footer-links">
            {services.slice(0, 3).map((service) => (
              <NavLink key={service.slug} to={`/services/${service.slug}`}>
                {service.title}
              </NavLink>
            ))}
          </div>
        </div>
        <div>
          <h4>Latest</h4>
          <div className="footer-links">
            {newsItems.slice(0, 2).map((item) => (
              <NavLink key={item.slug} to={`/news/${item.slug}`}>
                {item.title}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bar">
        <span>© {new Date().getFullYear()} NAgent Classification</span>
        <span className="muted">Secure cloud in Bergen · Singapore · Houston · Piraeus</span>
      </div>
    </footer>
  )
}
