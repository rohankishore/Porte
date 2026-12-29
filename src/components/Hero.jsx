import { useEffect, useRef, useState } from 'react'
import { ChevronDown, MapPin, QrCode, Sparkles, Star, Ticket } from 'lucide-react'
import Navbar from './Navbar'

export default function Hero() {
  const trackRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let rafId = null

    const updateProgress = () => {
      if (!trackRef.current) return
      const rect = trackRef.current.getBoundingClientRect()
      const scrollable = Math.max(1, rect.height - window.innerHeight)
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollable)
      setProgress(scrolled / scrollable)
    }

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Shade closes from 0% -> 82% of scroll; final 18% blends seamlessly into white
  const shadeProgress = Math.min(progress / 0.8, 1)
  const fadeOut = progress > 0.78 ? (progress - 0.78) / 0.22 : 0
  const windowScale = 1 + progress * 0.08

  return (
    <section ref={trackRef} className="plane-hero-track">
      <div
        className="plane-hero-sticky"
        style={{
          backgroundColor: fadeOut > 0 ? `rgba(255, 255, 255, ${fadeOut})` : undefined,
        }}
      >
        <div className="plane-cabin-wall" style={{ opacity: 1 - fadeOut * 0.9 }} aria-hidden="true" />

        <Navbar />

        <div
          className="plane-window-shell"
          style={{
            transform: `scale(${windowScale})`,
            opacity: 1 - fadeOut,
          }}
        >
          {/* Outer metallic airplane window bezel */}
          <div className="plane-window-bezel">
            <div className="plane-window-inner">
              {/* Sky & Clouds inside window */}
              <div className="plane-sky-bg" aria-hidden="true">
                <div className="plane-cloud plane-cloud--1" />
                <div className="plane-cloud plane-cloud--2" />
                <div className="plane-glare" />
              </div>

              {/* Content inside the airplane window */}
              <div
                className="plane-window-content"
                style={{
                  transform: `translateY(${progress * 24}px)`,
                  opacity: Math.max(0, 1 - shadeProgress * 1.15),
                }}
              >
                <div className="plane-brand-sticker">
                  <Ticket size={14} strokeWidth={2.5} />
                  <span>Porte</span>
                </div>

                <div className="plane-note-card">
                  <h1>Place for your events, tickets &amp; passes</h1>
                  <p>
                    Open-source event ticketing and QR entry. Free events, instant passes, zero
                    friction.
                  </p>
                </div>

                {/* Tilted Event Pass Card inside window */}
                <div className="plane-widget-card">
                  <div className="plane-widget-header">
                    <span>Where are you going?</span>
                    <QrCode size={15} />
                  </div>

                  <div className="plane-widget-grid">
                    <div className="plane-widget-cell is-accent">
                      <small>Type</small>
                      <strong>Concerts &amp; Fests</strong>
                    </div>
                    <div className="plane-widget-cell">
                      <small>City</small>
                      <strong>
                        <MapPin size={11} style={{ verticalAlign: 'middle', marginRight: 3 }} />
                        Your City
                      </strong>
                    </div>
                    <div className="plane-widget-cell">
                      <small>Admission</small>
                      <strong>Free Entry</strong>
                    </div>
                  </div>

                  <div className="plane-widget-actions">
                    <a href="#live-demo" className="plane-btn-primary">
                      <Sparkles size={14} />
                      <span>Try QR Pass</span>
                    </a>
                    <a
                      href="https://github.com/rohankishore/Porte"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="plane-btn-github"
                    >
                      <Star size={14} />
                      <span>Star Repo</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Pull-down Airplane Window Shade (closes as you scroll) */}
              <div
                className="plane-window-shade"
                style={{
                  transform: `translateY(${-100 + shadeProgress * 100}%)`,
                }}
                aria-hidden="true"
              >
                <div className="plane-shade-rib" />
                <div className="plane-shade-rib" />
                <div className="plane-shade-handle" />
              </div>
            </div>
          </div>

          <div
            className="plane-scroll-cue"
            style={{ opacity: Math.max(0, 1 - progress * 4) }}
          >
            <span>Scroll to close window</span>
            <ChevronDown size={15} />
          </div>
        </div>
      </div>
    </section>
  )
}
