import { Link } from 'react-router-dom'
import './AuthLayout.css'

function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="auth-layout">
      <div className="auth-layout__brand">
        <Link to="/" className="auth-layout__logo">
          <span className="navbar__logo-mark">LH</span>
          LearnHub
        </Link>

        <div className="auth-layout__pitch">
          <h2>Skills that compound.</h2>
          <p>Every course ends with something you built, not just a video you watched.</p>
        </div>

        <div className="auth-layout__stats">
          <div>
            <strong>2.4M+</strong>
            <span>Students</span>
          </div>
          <div>
            <strong>1,860</strong>
            <span>Courses</span>
          </div>
          <div>
            <strong>4.8</strong>
            <span>Avg. rating</span>
          </div>
        </div>
      </div>

      <div className="auth-layout__form-side">
        <div className="auth-layout__form-box">
          <h1>{title}</h1>
          {subtitle && <p className="auth-layout__subtitle">{subtitle}</p>}
          {children}
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
