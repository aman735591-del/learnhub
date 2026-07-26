import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import '../components/AuthForm.css'

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', agree: false })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (field) => (e) => {
    const value = field === 'agree' ? e.target.checked : e.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Name is required'

    if (!form.email) nextErrors.email = 'Email is required'
    else if (!validateEmail(form.email)) nextErrors.email = 'Enter a valid email address'

    if (!form.password) nextErrors.password = 'Password is required'
    else if (form.password.length < 6) nextErrors.password = 'Password must be at least 6 characters'

    if (form.confirmPassword !== form.password) nextErrors.confirmPassword = 'Passwords do not match'

    if (!form.agree) nextErrors.agree = 'You must accept the terms to continue'

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
      // Backend auth isn't connected yet — this is where the signup API call will go.
      setTimeout(() => navigate('/'), 1200)
    }
  }

  return (
    <AuthLayout title="Create your account" subtitle="Start learning in under a minute.">
      {submitted ? (
        <div className="auth-form__notice">✓ Account created — redirecting you to the homepage...</div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="auth-form__field">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              type="text"
              placeholder="Aman Sharma"
              value={form.name}
              onChange={handleChange('name')}
              className={errors.name ? 'has-error' : ''}
            />
            {errors.name && <span className="auth-form__error">{errors.name}</span>}
          </div>

          <div className="auth-form__field">
            <label htmlFor="signup-email">Email</label>
            <input
              id="signup-email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange('email')}
              className={errors.email ? 'has-error' : ''}
            />
            {errors.email && <span className="auth-form__error">{errors.email}</span>}
          </div>

          <div className="auth-form__field">
            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange('password')}
              className={errors.password ? 'has-error' : ''}
            />
            {errors.password && <span className="auth-form__error">{errors.password}</span>}
          </div>

          <div className="auth-form__field">
            <label htmlFor="confirm-password">Confirm password</label>
            <input
              id="confirm-password"
              type="password"
              placeholder="••••••••"
              value={form.confirmPassword}
              onChange={handleChange('confirmPassword')}
              className={errors.confirmPassword ? 'has-error' : ''}
            />
            {errors.confirmPassword && <span className="auth-form__error">{errors.confirmPassword}</span>}
          </div>

          <label className="auth-form__checkbox-row">
            <input type="checkbox" checked={form.agree} onChange={handleChange('agree')} />
            <span>
              I agree to the <Link to="#">Terms of Service</Link> and <Link to="#">Privacy Policy</Link>
            </span>
          </label>
          {errors.agree && <span className="auth-form__error" style={{ marginTop: -14, marginBottom: 14, display: 'block' }}>{errors.agree}</span>}

          <button type="submit" className="btn btn-primary auth-form__submit">Create account</button>

          <div className="auth-form__divider">or continue with</div>

          <div className="auth-form__social">
            <button type="button">Google</button>
            <button type="button">GitHub</button>
          </div>

          <p className="auth-form__footer">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </form>
      )}
    </AuthLayout>
  )
}

export default Signup
