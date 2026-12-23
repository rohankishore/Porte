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

        <button
          type="button"
          className="auth-google"
          onClick={async () => {
            setError('')
            setMessage('')
            if (!isSupabaseConfigured || !supabase) {
              setError(
                'Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your .env file to enable login.'
              )
              return
            }
            setLoading(true)
            const { error: oauthError } = await supabase.auth.signInWithOAuth({
              provider: 'google',
              options: { redirectTo: window.location.origin },
            })
            if (oauthError) {
              setError(oauthError.message || 'Google sign-in failed.')
              setLoading(false)
            }
          }}
          disabled={loading}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.09.73-2.49 1.16-4.22 1.16-3.24 0-5.99-2.19-6.97-5.13H1.03v3.14C3.04 21.14 7.21 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.03 14.02A7.18 7.18 0 0 1 4.65 12c0-.7.13-1.38.38-2.02V6.84H1.03A11.96 11.96 0 0 0 0 12c0 1.93.46 3.76 1.03 5.16l4-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.85c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.04 2.86 1.03 6.84l4 3.14C6.01 7.04 8.76 4.85 12 4.85Z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        <div className="auth-divider">
          <span>or</span>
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
