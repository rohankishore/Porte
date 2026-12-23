import { useEffect, useState } from 'react'
import { LogOut, Ticket } from 'lucide-react'
import { supabase } from '../lib/supabase'
import AuthModal from './AuthModal'

export default function Navbar() {
  const [user, setUser] = useState(null)
  const [authOpen, setAuthOpen] = useState(false)

  useEffect(() => {
    if (!supabase) return

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    if (!supabase) return
    await supabase.auth.signOut()
  }

  return (
    <>
      <header className="nav-wrap">
        <nav className="nav-pill" aria-label="Primary navigation">
          <a href="#" className="nav-brand">
            <span className="nav-logo-mark" aria-hidden="true">
              <Ticket size={15} strokeWidth={2.3} />
            </span>
            <span>Porte</span>
          </a>

          <div className="nav-links">
            <a href="#how-it-works">How it works</a>
            <a href="#live-demo">QR Demo</a>
            <a href="#open-source">Open Source</a>
          </div>

          {user ? (
            <button
              type="button"
              className="nav-cta nav-cta--user"
              onClick={handleSignOut}
              title={`Signed in as ${user.email}`}
            >
              <span>{user.email?.split('@')[0]}</span>
              <LogOut size={13} />
            </button>
          ) : (
            <button type="button" className="nav-cta" onClick={() => setAuthOpen(true)}>
              Log in
            </button>
          )}
        </nav>
      </header>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  )
}
