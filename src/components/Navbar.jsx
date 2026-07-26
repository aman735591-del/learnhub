import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Courses', to: '/courses' },
  { label: 'Categories', to: '/courses' },
  { label: 'About', to: '#' },
  { label: 'Pricing', to: '#' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-mark">LH</span>
          LearnHub
        </Link>

        <nav className={`navbar__links ${isOpen ? 'navbar__links--open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <Link key={link.label} to={link.to} className="navbar__link" onClick={() => setIsOpen(false)}>
              {link.label}
            </Link>
          ))}
          <div className="navbar__actions navbar__actions--mobile">
            <Link to="/login" className="btn btn-ghost">Log in</Link>
            <Link to="/signup" className="btn btn-primary">Sign up</Link>
          </div>
        </nav>

        <div className="navbar__actions navbar__actions--desktop">
          <Link to="/login" className="btn btn-ghost">Log in</Link>
          <Link to="/signup" className="btn btn-primary">Sign up</Link>
        </div>

        <button
          className="navbar__toggle"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

export default Navbar
