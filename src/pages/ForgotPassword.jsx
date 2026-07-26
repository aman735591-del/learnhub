import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import '../components/AuthForm.css'

function ForgotPassword() {
  const [step, setStep] = useState('email')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [error, setError] = useState('')

  const handleEmailSubmit = (e) => {
    e.preventDefault()
    if (!email) return setError('Enter your email address')
    setError('')
    // Backend isn't connected yet — this is where the OTP request API call will go.
    setStep('reset')
  }

  const handleResetSubmit = (e) => {
    e.preventDefault()
    if (otp.length !== 6) return setError('Enter the 6-digit OTP sent to your email')
    if (newPassword.length < 6) return setError('New password must be at least 6 characters')
    setError('')
    setStep('done')
  }

  if (step === 'done') {
    return (
      <AuthLayout title="Password reset" subtitle="You're all set.">
        <div className="auth-form__notice">✓ Your password has been updated. You can now log in with your new password.</div>
        <Link to="/login" className="btn btn-primary auth-form__submit" style={{ textAlign: 'center' }}>Back to login</Link>
      </AuthLayout>
    )
  }

  if (step === 'reset') {
    return (
      <AuthLayout title="Check your email" subtitle={`We sent a 6-digit code to ${email}`}>
        <form onSubmit={handleResetSubmit} noValidate>
          <div className="auth-form__field">
            <label htmlFor="otp">Verification code</label>
            <input
              id="otp"
              type="text"
              maxLength={6}
              placeholder="123456"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
            />
          </div>

          <div className="auth-form__field">
            <label htmlFor="new-password">New password</label>
            <input
              id="new-password"
              type="password"
              placeholder="••••••••"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>

          {error && <span className="auth-form__error" style={{ display: 'block', marginBottom: 16 }}>{error}</span>}

          <button type="submit" className="btn btn-primary auth-form__submit">Reset password</button>

          <p className="auth-form__footer">
            <Link to="/login">Back to login</Link>
          </p>
        </form>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Forgot password?" subtitle="Enter your email and we'll send you a reset code.">
      <form onSubmit={handleEmailSubmit} noValidate>
        <div className="auth-form__field">
          <label htmlFor="forgot-email">Email</label>
          <input
            id="forgot-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {error && <span className="auth-form__error" style={{ display: 'block', marginBottom: 16 }}>{error}</span>}

        <button type="submit" className="btn btn-primary auth-form__submit">Send reset code</button>

        <p className="auth-form__footer">
          <Link to="/login">Back to login</Link>
        </p>
      </form>
    </AuthLayout>
  )
}

export default ForgotPassword
