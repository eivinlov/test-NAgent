import { NavLink } from 'react-router-dom'

const links = [
  { to: '/home', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/news', label: 'News' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navigation() {
  return (
    <header className="nav-shell">
      <div className="brand">
        <div className="brand-mark">N</div>
        <div>
          <div className="brand-name">NAgent</div>
          <div className="brand-tag">Agentic Classification</div>
        </div>
      </div>
      <nav className="nav-links">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="nav-actions">
        <NavLink to="/login" className="ghost-btn">
          Client login
        </NavLink>
        <NavLink to="/contact" className="primary-btn">
          Talk to us
        </NavLink>
      </div>
    </header>
  )
}
