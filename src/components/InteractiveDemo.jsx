import { useState } from 'react'
import { CheckCircle2, Clock, MapPin, QrCode, RotateCcw, ScanLine, ShieldAlert } from 'lucide-react'

const SAMPLE_EVENTS = [
  {
    id: 'concert',
    label: 'Indie Concert',
    title: 'Midnight Echoes Live',
    venue: 'Riverside Amphitheatre · Gate A',
    date: 'Sat, 27 Dec · 7:30 PM',
    attendee: 'Aarav Mehta',
    ticketCode: 'PRT-849210',
    limit: '340 / 400 registered',
  },
  {
    id: 'meetup',
    label: 'Tech Meetup',
    title: 'Open Source Builders Night',
    venue: 'Civic Innovation Hub · Hall 2',
    date: 'Thu, 8 Jan · 6:00 PM',
    attendee: 'Maya Lin',
    ticketCode: 'PRT-204819',
    limit: '112 / 150 registered',
  },
  {
    id: 'campus',
    label: 'Campus Fest',
    title: 'Winter Design & Music Fest',
    venue: 'North Quad Auditorium',
    date: 'Fri, 16 Jan · 4:00 PM',
    attendee: 'Samir Patel',
    ticketCode: 'PRT-591034',
    limit: '480 / 500 registered',
  },
  {
    id: 'workshop',
    label: 'Workshop',
    title: 'Analog Synth & Sound Lab',
    venue: 'Studio 4B · Community Arts',
    date: 'Sun, 25 Jan · 2:00 PM',
    attendee: 'Elena Rostova',
    ticketCode: 'PRT-773105',
    limit: '38 / 40 registered',
  },
]

export default function InteractiveDemo() {
  const [selectedId, setSelectedId] = useState(SAMPLE_EVENTS[0].id)
  const [scanCount, setScanCount] = useState(0)

  const activeEvent = SAMPLE_EVENTS.find((ev) => ev.id === selectedId) || SAMPLE_EVENTS[0]

  const handleSelectEvent = (id) => {
    setSelectedId(id)
    setScanCount(0)
  }

  const handleSimulateScan = () => {
    setScanCount((prev) => prev + 1)
  }

  const handleReset = () => {
    setScanCount(0)
  }

  const scanState = scanCount === 0 ? 'ready' : scanCount === 1 ? 'valid' : 'duplicate'

  return (
    <section id="live-demo" className="section" style={{ paddingTop: 28 }}>
      <div className="section-header">
        <span className="section-eyebrow">Interactive Preview</span>
        <h2 className="section-title">Digital passes &amp; duplicate-proof QR entry</h2>
        <p className="section-desc">
          Pick an event type below to preview an attendee&apos;s free ticket pass, then simulate a
          gate scan to see how Porte prevents duplicate entries.
        </p>
      </div>

      <div className="demo-grid">
        {/* Left: Digital Ticket Pass */}
        <div className="demo-panel">
          <div>
            <div className="event-picker" role="tablist" aria-label="Sample events">
              {SAMPLE_EVENTS.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  role="tab"
                  aria-selected={ev.id === selectedId}
                  className={`event-chip ${ev.id === selectedId ? 'is-active' : ''}`}
                  onClick={() => handleSelectEvent(ev.id)}
                >
                  {ev.label}
                </button>
              ))}
            </div>

            <div className="ticket-pass">
              <div className="ticket-pass__header">
                <div>
                  <span className="mini-pill mini-pill--light" style={{ display: 'inline-block', marginBottom: 8 }}>
                    FREE ADMISSION
                  </span>
                  <h3 style={{ margin: '0 0 6px', fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
                    {activeEvent.title}
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.84rem', color: '#475569' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <MapPin size={14} color="#0972ea" />
                      {activeEvent.venue}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Clock size={14} color="#0972ea" />
                      {activeEvent.date}
                    </span>
                  </div>
                </div>

                <div style={{ textAlign: 'right', fontSize: '0.75rem', color: '#64748b' }}>
                  <div>Ticket ID</div>
                  <strong style={{ color: '#0f172a', fontFamily: 'ui-monospace, monospace' }}>
                    #{activeEvent.ticketCode}
                  </strong>
                </div>
              </div>

              <div className="ticket-pass__body">
                <div>
                  <div style={{ fontSize: '0.74rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Attendee
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 600, margin: '2px 0 6px' }}>
                    {activeEvent.attendee}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{activeEvent.limit}</div>
                </div>

                <div className="qr-box" aria-label={`QR Code for ${activeEvent.ticketCode}`}>
                  <QrCode size={84} strokeWidth={1.6} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Gate Scanner Simulation */}
        <div className="scanner-panel">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#93c5fd', letterSpacing: '0.02em' }}>
                VOLUNTEER GATE SCANNER
              </span>
              <span style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.55)', fontFamily: 'ui-monospace, monospace' }}>
                Scans: {scanCount}
              </span>
            </div>

            <div className="scan-status">
              {scanState === 'ready' && (
                <>
                  <span className="scan-badge scan-badge--ready">
                    <ScanLine size={14} /> Ready to scan
                  </span>
                  <h4 style={{ margin: '0 0 6px', fontSize: '1.1rem' }}>Waiting for QR pass</h4>
                  <p style={{ margin: 0, fontSize: '0.87rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
                    Click &ldquo;Simulate QR Scan&rdquo; to verify ticket{' '}
                    <code>#{activeEvent.ticketCode}</code> at {activeEvent.venue}.
                  </p>
                </>
              )}

              {scanState === 'valid' && (
                <>
                  <span className="scan-badge scan-badge--valid">
                    <CheckCircle2 size={14} /> Verified · Entry Granted
                  </span>
                  <h4 style={{ margin: '0 0 6px', fontSize: '1.1rem' }}>
                    Welcome, {activeEvent.attendee}
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.87rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.5 }}>
                    Ticket <code>#{activeEvent.ticketCode}</code> is authentic and has now been
                    marked as checked in. Try scanning again to test duplicate protection.
                  </p>
                </>
              )}

              {scanState === 'duplicate' && (
                <>
                  <span className="scan-badge scan-badge--duplicate">
                    <ShieldAlert size={14} /> Already Checked In
                  </span>
                  <h4 style={{ margin: '0 0 6px', fontSize: '1.1rem' }}>Duplicate entry prevented</h4>
                  <p style={{ margin: 0, fontSize: '0.87rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.5 }}>
                    Ticket <code>#{activeEvent.ticketCode}</code> was already scanned at the gate.
                    Organisers are alerted immediately so passes cannot be reused.
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="scan-actions">
            <button type="button" className="btn-scan" onClick={handleSimulateScan}>
              <ScanLine size={16} />
              <span>{scanCount === 0 ? 'Simulate QR Scan' : 'Scan Pass Again'}</span>
            </button>
            <button type="button" className="btn-reset" onClick={handleReset}>
              <RotateCcw size={14} style={{ marginRight: 6, verticalAlign: 'text-bottom' }} />
              Reset
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
