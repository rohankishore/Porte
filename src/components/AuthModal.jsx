import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Loader2, LogIn, Mail, MapPin, ShieldCheck, X } from 'lucide-react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const QUICK_CITIES = ['Bengaluru', 'Mumbai', 'Delhi', 'London', 'New York', 'San Francisco']

function isAtLeast18(dobString) {
  if (!dobString) return false
  const dob = new Date(dobString)
  if (Number.isNaN(dob.getTime())) return false
  const today = new Date()
  let age = today.getFullYear() - dob.getFullYear()
  const monthDiff = today.getMonth() - dob.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age -= 1
  }
  return age >= 18
}

export default function AuthModal({ isOpen, onClose }) {
  const [mode, setMode] = useState('signin')
  const [step, setStep] = useState(1)
  const [direction, setDirection] = useState('forward')

  // Registration & Sign-in fields
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [dob, setDob] = useState('')
  const [city, setCity] = useState('')
  const [neighborhood, setNeighborhood] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  if (!isOpen) return null

  const switchMode = (nextMode) => {
    setMode(nextMode)
    setStep(1)
    setDirection('forward')
    setError('')
    setMessage('')
  }

  const goToStep = (nextStep, dir = 'forward') => {
    setError('')
    setDirection(dir)
    setStep(nextStep)
  }

  const handleStep1Next = (e) => {
    e.preventDefault()
    setError('')
    if (!name.trim()) {
      setError('Please enter your full name.')
      return
    }
    if (!email.trim()) {
      setError('Please enter your email address.')
      return
    }
    if (!dob) {
      setError('Please enter your date of birth.')
      return
    }
    if (!isAtLeast18(dob)) {
      setError('You must be at least 18 years old to register on Porte.')
      return
    }
    goToStep(2, 'forward')
  }

  const handleStep2Next = (e) => {
    e.preventDefault()
    setError('')
    if (!city.trim()) {
      setError('Please enter or pick your city.')
      return
    }
    goToStep(3, 'forward')
  }

  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')

    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (!isSupabaseConfigured || !supabase) {
      setError('Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your .env file.')
      return
    }

    setLoading(true)
    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: name.trim(),
            dob,
            city: city.trim(),
            neighborhood: neighborhood.trim(),
          },
        },
      })
      if (signUpError) throw signUpError
      if (data?.session) {
        onClose()
      } else {
        setMessage('Account created. Check your inbox or sign in if email verification is off.')
      }
    } catch (err) {
      setError(err.message || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  const handleSignInSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')

    if (!isSupabaseConfigured || !supabase) {
      setError('Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your .env file.')
      return
    }

    setLoading(true)
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })
      if (signInError) throw signInError
      onClose()
    } catch (err) {
      setError(err.message || 'Authentication failed.')
    } finally {
      setLoading(false)
    }
  }

  const handleMagicLink = async () => {
    setError('')
    setMessage('')

    if (!email.trim()) {
      setError('Enter your email first to receive a magic link.')
      return
    }
    if (!isSupabaseConfigured || !supabase) {
      setError('Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your .env file.')
      return
    }

    setLoading(true)
    try {
      const { error: otpError } = await supabase.auth.signInWithOtp({ email: email.trim() })
      if (otpError) throw otpError
      setMessage('Magic link sent. Check your inbox.')
    } catch (err) {
      setError(err.message || 'Could not send magic link.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-backdrop" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
      <div className="auth-modal ios26-sheet">
        <button type="button" className="auth-close" onClick={onClose} aria-label="Close login modal">
          <X size={18} />
        </button>

        <div className="auth-header">
          <span className="section-eyebrow" style={{ marginBottom: 8 }}>
            {mode === 'signin' ? 'Porte Account' : `Step ${step} of 3`}
          </span>
          <h3 id="auth-modal-title">
            {mode === 'signin'
              ? 'Log in to Porte'
              : step === 1
                ? 'Tell us about you'
                : step === 2
                  ? 'Where are you based?'
                  : 'Secure your account'}
          </h3>
          <p>
            {mode === 'signin'
              ? 'Access events in your city and your QR passes.'
              : step === 1
                ? 'Enter your name, email, and date of birth (18+).'
                : step === 2
                  ? 'We will show concerts, meetups, and workshops near you.'
                  : 'Set a password to finish creating your Porte pass.'}
          </p>
        </div>

        {mode === 'signup' && (
          <div className="ios26-progress" aria-hidden="true">
            {[1, 2, 3].map((dot) => (
              <span
                key={dot}
                className={`ios26-progress__bar ${step >= dot ? 'is-active' : ''}`}
              />
            ))}
          </div>
        )}

        {mode === 'signin' ? (
          <form onSubmit={handleSignInSubmit} className="auth-form ios26-step ios26-step--forward">
            <label className="auth-field">
              <span>Email</span>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="auth-field">
              <span>Password</span>
              <input
                type="password"
                required
                minLength={6}
                placeholder="Your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>

            {error && <div className="auth-alert auth-alert--error">{error}</div>}
            {message && <div className="auth-alert auth-alert--success">{message}</div>}

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? <Loader2 size={16} className="spin" /> : <LogIn size={16} />}
              <span>Log in</span>
            </button>

            <button
              type="button"
              className="auth-magic"
              onClick={handleMagicLink}
              disabled={loading}
            >
              <Mail size={15} />
              <span>Send magic link instead</span>
            </button>
          </form>
        ) : (
          <div key={step} className={`ios26-step ios26-step--${direction}`}>
            {step === 1 && (
              <form onSubmit={handleStep1Next} className="auth-form">
                <label className="auth-field">
                  <span>Full Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Aarav Mehta"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>

                <label className="auth-field">
                  <span>Email</span>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>

                <label className="auth-field">
                  <span>Date of Birth (18+ required)</span>
                  <input
                    type="date"
                    required
                    value={dob}
                    max={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setDob(e.target.value)}
                  />
                </label>

                {error && <div className="auth-alert auth-alert--error">{error}</div>}

                <button type="submit" className="auth-submit">
                  <span>Continue to City</span>
                  <ArrowRight size={16} />
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleStep2Next} className="auth-form">
                <label className="auth-field">
                  <span>City</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bengaluru"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </label>

                <div className="city-chips">
                  {QUICK_CITIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`city-chip ${city.toLowerCase() === c.toLowerCase() ? 'is-selected' : ''}`}
                      onClick={() => setCity(c)}
                    >
                      <MapPin size={12} />
                      <span>{c}</span>
                    </button>
                  ))}
                </div>

                <label className="auth-field">
                  <span>Neighborhood / Area (optional)</span>
                  <input
                    type="text"
                    placeholder="e.g. Indiranagar, SoHo"
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                  />
                </label>

                {error && <div className="auth-alert auth-alert--error">{error}</div>}

                <div className="auth-step-actions">
                  <button
                    type="button"
                    className="auth-back"
                    onClick={() => goToStep(1, 'back')}
                  >
                    <ArrowLeft size={16} />
                    <span>Back</span>
                  </button>
                  <button type="submit" className="auth-submit" style={{ flex: 1 }}>
                    <span>Continue to Password</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <form onSubmit={handleRegisterSubmit} className="auth-form">
                <div className="summary-pill">
                  <ShieldCheck size={15} color="#0972ea" />
                  <span>
                    {name} · {city}
                  </span>
                </div>

                <label className="auth-field">
                  <span>Password</span>
                  <input
                    type="password"
                    required
                    minLength={6}
                    placeholder="At least 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </label>

                <label className="auth-field">
                  <span>Confirm Password</span>
                  <input
                    type="password"
                    required
                    minLength={6}
                    placeholder="Re-enter password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </label>

                {error && <div className="auth-alert auth-alert--error">{error}</div>}
                {message && <div className="auth-alert auth-alert--success">{message}</div>}

                <div className="auth-step-actions">
                  <button
                    type="button"
                    className="auth-back"
                    onClick={() => goToStep(2, 'back')}
                    disabled={loading}
                  >
                    <ArrowLeft size={16} />
                    <span>Back</span>
                  </button>
                  <button type="submit" className="auth-submit" style={{ flex: 1 }} disabled={loading}>
                    {loading ? <Loader2 size={16} className="spin" /> : <Check size={16} />}
                    <span>Create Account</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        <div className="auth-footer">
          {mode === 'signin' ? (
            <>
              New to Porte?{' '}
              <button type="button" className="auth-link" onClick={() => switchMode('signup')}>
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button type="button" className="auth-link" onClick={() => switchMode('signin')}>
                Log in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
