import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import '../components/AuthForm.css'

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (field) => (e) => {
    const value = field === 'remember' ? e.target.checked : e.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = {}

    if (!form.email) nextErrors.email = 'Email is required'
    else if (!validateEmail(form.email)) nextErrors.email = 'Enter a valid email address'

    if (!form.password) nextErrors.password = 'Password is required'
    else if (form.password.length < 6) nextErrors.password = 'Password must be at least 6 characters'

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
      // Backend auth isn't connected yet — this is where the login API call will go.
      setTimeout(() => navigate('/'), 1200)
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to continue where you left off.">
      {submitted ? (
        <div className="auth-form__notice">✓ Login successful — redirecting you to the homepage...</div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="auth-form__field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange('email')}
              className={errors.email ? 'has-error' : ''}
            />
            {errors.email && <span className="auth-form__error">{errors.email}</span>}
          </div>

          <div className="auth-form__field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange('password')}
              className={errors.password ? 'has-error' : ''}
            />
            {errors.password && <span className="auth-form__error">{errors.password}</span>}
          </div>

          <div className="auth-form__row">
            <label className="auth-form__remember">
              <input type="checkbox" checked={form.remember} onChange={handleChange('remember')} />
              Remember me
            </label>
            <Link to="/forgot-password" className="auth-form__forgot">Forgot password?</Link>
          </div>

          <button type="submit" className="btn btn-primary auth-form__submit">Log in</button>

          <div className="auth-form__divider">or continue with</div>

          <div className="auth-form__social">
            <button type="button">Google</button>
            <button type="button">GitHub</button>
          </div>

          <p className="auth-form__footer">
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
        </form>
      )}
    </AuthLayout>
  )
}

export default Login
