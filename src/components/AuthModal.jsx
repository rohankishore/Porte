import { useState } from 'react'
import { Loader2, LogIn, Mail, X } from 'lucide-react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

export default function AuthModal({ isOpen, onClose }) {
  const [mode, setMode] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')

    if (!isSupabaseConfigured || !supabase) {
      setError(
        'Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your .env file to enable login.'
      )
      return
    }

    setLoading(true)
    try {
      if (mode === 'signin') {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (signInError) throw signInError
        onClose()
      } else {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        })
        if (signUpError) throw signUpError
        if (data?.session) {
          onClose()
        } else {
          setMessage('Check your email for a confirmation link.')
        }
      }
    } catch (err) {
      setError(err.message || 'Authentication failed.')
    } finally {
      setLoading(false)
    }
  }

  const handleMagicLink = async () => {
    setError('')
    setMessage('')

    if (!email) {
      setError('Enter your email first to receive a magic link.')
      return
    }
    if (!isSupabaseConfigured || !supabase) {
      setError(
        'Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your .env file to enable login.'
      )
      return
    }

    setLoading(true)
    try {
      const { error: otpError } = await supabase.auth.signInWithOtp({ email })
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
      <div className="auth-modal">
        <button type="button" className="auth-close" onClick={onClose} aria-label="Close login modal">
          <X size={18} />
        </button>

        <div className="auth-header">
          <span className="section-eyebrow" style={{ marginBottom: 8 }}>
            Porte Account
          </span>
          <h3 id="auth-modal-title">
            {mode === 'signin' ? 'Log in to Porte' : 'Create your account'}
          </h3>
          <p>
            {mode === 'signin'
              ? 'Manage your events and digital passes.'
              : 'Start hosting free events with QR entry.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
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
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {error && <div className="auth-alert auth-alert--error">{error}</div>}
          {message && <div className="auth-alert auth-alert--success">{message}</div>}

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? <Loader2 size={16} className="spin" /> : <LogIn size={16} />}
            <span>{mode === 'signin' ? 'Log in' : 'Sign up'}</span>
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

        <div className="auth-footer">
          {mode === 'signin' ? (
            <>
              New to Porte?{' '}
              <button type="button" className="auth-link" onClick={() => setMode('signup')}>
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button type="button" className="auth-link" onClick={() => setMode('signin')}>
                Log in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
