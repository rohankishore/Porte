import { Ticket } from 'lucide-react'

export default function Navbar() {
  return (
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

        <a href="#live-demo" className="nav-cta">
          Try Demo
        </a>
      </nav>
    </header>
  )
}
