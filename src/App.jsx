import { AlertTriangle, ArrowRight, Star, Ticket } from 'lucide-react'
import Hero from './components/Hero'
import WorkflowSection from './components/WorkflowSection'
import InteractiveDemo from './components/InteractiveDemo'
import OpenSourceSection from './components/OpenSourceSection'

export default function App() {
  return (
    <>
      <Hero />

      {/* Early development notice directly reflecting README.md */}
      <div className="notice-banner">
        <div className="notice-card" role="note" aria-label="Early development notice">
          <div className="notice-icon" aria-hidden="true">
            <AlertTriangle size={18} />
          </div>
          <div className="notice-text">
            <h4>Early Development Notice — Free Events Only</h4>
            <p>
              Porte is an open-source project currently in active early development (Dec 2026) and
              has not yet undergone independent security audits. Paid ticketing and payment
              processing are intentionally disabled — only free events are supported right now.
            </p>
          </div>
        </div>
      </div>

      <main>
        <WorkflowSection />
        <InteractiveDemo />
        <OpenSourceSection />

        <div className="bottom-cta">
          <div className="bottom-cta-card">
            <h2>Ready to host your next free event?</h2>
            <p>
              Spin up Porte for your concert, meetup, or campus gathering. Like what we&apos;re
              building? Leave a star on GitHub to support the project.
            </p>
            <div className="hero-actions">
              <a href="#live-demo" className="hero-cta-primary">
                <span>Explore the QR Pass Demo</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="https://github.com/rohankishore/Porte"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-cta-secondary"
              >
                <Star size={16} />
                <span>Star the Repo</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      <footer className="site-footer">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600, color: '#0f172a' }}>
          <Ticket size={16} color="#0972ea" />
          <span>Porte</span>
          <span style={{ fontWeight: 400, color: '#64748b' }}>· Open-Source Event Ticketing</span>
        </div>

        <div className="footer-links">
          <a href="#how-it-works">How it works</a>
          <a href="#live-demo">QR Demo</a>
          <a href="#open-source">Open Source</a>
          <a href="https://github.com/rohankishore/Porte" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </footer>
    </>
  )
}
