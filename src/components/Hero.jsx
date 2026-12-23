import { ArrowDownRight, ArrowUpRight, Plus, QrCode, ScanLine, Sparkles, Star, Ticket } from 'lucide-react'
import Navbar from './Navbar'

export default function Hero() {
  return (
    <section className="hero-shell">
      <div className="cloud-layer" aria-hidden="true">
        <div className="cloud cloud--left-1" />
        <div className="cloud cloud--left-2" />
        <div className="cloud cloud--right-1" />
        <div className="cloud cloud--right-2" />
        <div className="cloud cloud--center-mist" />
      </div>

      <Navbar />

      <div className="hero-inner">
        <h1 className="hero-headline">
          Place for your
          <br />
          events, tickets
          <br />
          and entry passes
        </h1>

        <div className="cards-stage" aria-label="Porte event ticketing preview cards">
          {/* Left Action Card */}
          <div className="float-card float-card--manage">
            <p className="float-card__copy">
              Manage your concerts, 🎟️ meetups and entry passes 📱 directly in one app
            </p>
            <a href="#how-it-works" className="card-btn-dark">
              <Plus size={14} />
              <span>Create an event</span>
            </a>
          </div>

          {/* Center-Back Ticket Card */}
          <div className="float-card float-card--back" aria-hidden="true">
            <div className="tag-row">
              <span className="mini-pill mini-pill--light">FREE</span>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 500 }}>Main Hall</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700, letterSpacing: '-0.03em', color: '#0f172a' }}>
                14 Feb
              </div>
              <div style={{ fontSize: '0.68rem', color: '#64748b', marginTop: 2 }}>Sat, 7:00 PM</div>
            </div>
          </div>

          {/* Center-Front Dark Countdown / Pass Card */}
          <div className="float-card float-card--dark">
            <div className="tag-row">
              <span className="mini-pill">PASS</span>
              <span className="ticket-id">#PRT-8492</span>
            </div>

            <div>
              <div className="dark-card-title">Symphony Live</div>
              <div className="dark-card-days">3 Days</div>
              <div className="dark-card-date">Sat, 27 Dec · Free Entry</div>
            </div>

            <div className="tag-row" style={{ opacity: 0.85 }}>
              <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.72)' }}>QR Ready</span>
              <QrCode size={18} color="#60a5fa" />
            </div>
          </div>

          {/* Right Venue & Check-in Card */}
          <div className="float-card float-card--gate">
            <div className="gate-stop">
              <span>Dhwani Stage</span>
              <ArrowUpRight size={14} color="#1d8af8" />
            </div>
            <div className="gate-time">
              <Ticket size={12} color="#1d8af8" />
              <span>7:00 PM · Doors</span>
            </div>

            <div className="gate-stop" style={{ marginTop: 4 }}>
              <span>Sargam</span>
              <ArrowDownRight size={14} color="#1d8af8" />
            </div>
            <div className="gate-time" style={{ marginBottom: 12 }}>
              <ScanLine size={12} color="#1d8af8" />
              <span>8:30 PM · Check-in</span>
            </div>

            <a href="#live-demo" className="card-btn-dark">
              Verify QR pass
            </a>
          </div>
        </div>

        <p className="hero-subcopy">
          Open-source event ticketing and QR access management. Create free events, issue digital
          passes, and verify entry in seconds.
        </p>

        <div className="hero-actions">
          <a href="#live-demo" className="hero-cta-primary">
            <Sparkles size={16} />
            <span>Try Interactive QR Pass</span>
          </a>
          <a
            href="https://github.com/rohankishore/Porte"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cta-secondary"
          >
            <Star size={16} />
            <span>Star on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  )
}
