import './Footer.css'

const COLUMNS = [
  {
    title: 'Learn',
    links: ['Web Development', 'Artificial Intelligence', 'Data Analytics', 'Cloud Computing'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Press', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Blog', 'Help Center', 'Community', 'Instructor Hub'],
  },
  {
    title: 'Legal',
    links: ['Terms of Service', 'Privacy Policy', 'Cookie Settings'],
  },
]

const SOCIALS = ['X', 'IN', 'GH', 'YT']

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <a href="#" className="navbar__logo footer__logo">
            <span className="navbar__logo-mark">LH</span>
            LearnHub
          </a>
          <p className="footer__tagline">
            Practical courses for people building real things.
          </p>
          <div className="footer__socials">
            {SOCIALS.map((s) => (
              <a href="#" className="footer__social" key={s}>{s}</a>
            ))}
          </div>
        </div>

        <div className="footer__columns">
          {COLUMNS.map((col) => (
            <div className="footer__column" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© 2026 LearnHub. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
