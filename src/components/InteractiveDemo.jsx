import { useState } from 'react'
import { CheckCircle2, Clock, MapPin, RotateCcw, ScanLine, ShieldAlert } from 'lucide-react'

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
    accent: '#1d8af8',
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
    accent: '#0972ea',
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
    accent: '#2563eb',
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
    accent: '#0284c7',
  },
]

function EventArtwork({ eventId }) {
  return (
    <svg viewBox="0 0 120 72" fill="none" className="ticket-art" aria-hidden="true">
      <rect width="120" height="72" rx="14" fill="#EFF6FF" />
      <circle cx="96" cy="18" r="24" fill="#DBEAFE" opacity="0.8" />
      {eventId === 'concert' && (
        <g>
          <path d="M26 50V26L52 21V45" stroke="#0972EA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="22" cy="51" r="5" fill="#1D8AF8" />
          <circle cx="48" cy="46" r="5" fill="#1D8AF8" />
          <path d="M68 44C73 34 79 34 84 44C89 54 95 54 100 44" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      {eventId === 'meetup' && (
        <g>
          <rect x="24" y="20" width="48" height="32" rx="6" fill="#0F172A" />
          <path d="M34 32L40 36L34 40" stroke="#60A5FA" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="45" y1="40" x2="58" y2="40" stroke="#38BDF8" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="92" cy="36" r="12" fill="#1D8AF8" opacity="0.2" />
          <circle cx="92" cy="36" r="6" fill="#1D8AF8" />
        </g>
      )}
      {eventId === 'campus' && (
        <g>
          <path d="M16 24C34 34 52 34 70 24C86 33 98 33 108 24" stroke="#0972EA" strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="30,29 36,41 24,41" fill="#1D8AF8" />
          <polygon points="54,31 60,43 48,43" fill="#60A5FA" />
          <polygon points="82,29 88,41 76,41" fill="#0972EA" />
          <circle cx="96" cy="52" r="6" fill="#93C5FD" />
        </g>
      )}
      {eventId === 'workshop' && (
        <g>
          <rect x="22" y="22" width="76" height="30" rx="8" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="2" />
          <circle cx="38" cy="37" r="7" fill="#1D8AF8" />
          <line x1="38" y1="37" x2="42" y2="32" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="60" cy="37" r="7" fill="#0F172A" />
          <line x1="60" y1="37" x2="64" y2="34" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
          <rect x="76" y="29" width="12" height="16" rx="3" fill="#DBEAFE" />
        </g>
      )}
    </svg>
  )
}

function ScannerIllustration({ scanState, ticketCode }) {
  const statusColor =
    scanState === 'valid' ? '#10B981' : scanState === 'duplicate' ? '#F59E0B' : '#38BDF8'

  return (
    <svg viewBox="0 0 260 154" fill="none" className="scanner-svg" aria-hidden="true">
      {/* Glow */}
      <circle cx="130" cy="76" r="62" fill={statusColor} opacity="0.12" />

      {/* Handheld / Kiosk Scanner Frame */}
      <rect x="64" y="14" width="132" height="126" rx="22" fill="#0B1220" stroke="#1E293B" strokeWidth="2" />
      <rect x="78" y="28" width="104" height="82" rx="14" fill="#111C33" />

      {/* Viewfinder corners */}
      <path d="M92 48V40H100" stroke={statusColor} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M168 48V40H160" stroke={statusColor} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M92 90V98H100" stroke={statusColor} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M168 90V98H160" stroke={statusColor} strokeWidth="2.8" strokeLinecap="round" />

      {/* Mini QR inside viewfinder */}
      <rect x="112" y="50" width="14" height="14" rx="3" stroke="#94A3B8" strokeWidth="2" />
      <rect x="134" y="50" width="14" height="14" rx="3" stroke="#94A3B8" strokeWidth="2" />
      <rect x="112" y="72" width="14" height="14" rx="3" stroke="#94A3B8" strokeWidth="2" />
      <rect x="136" y="74" width="10" height="10" rx="2" fill={statusColor} />

      {/* Animated laser line */}
      <rect x="94" y="68" width="72" height="3" rx="1.5" fill={statusColor} className="scanner-beam" />

      {/* Bottom status bar on device */}
      <circle cx="92" cy="124" r="4" fill={statusColor} />
      <text
        x="104"
        y="127"
        fill="#CBD5E1"
        fontSize="9"
        fontWeight="600"
        fontFamily="ui-monospace, monospace"
      >
        #{ticketCode}
      </text>
    </svg>
  )
}

export default function InteractiveDemo() {
  const [selectedId, setSelectedId] = useState(SAMPLE_EVENTS[0].id)
  const [scanCount, setScanCount] = useState(0)

  const activeEvent = SAMPLE_EVENTS.find((ev) => ev.id === selectedId) || SAMPLE_EVENTS[0]

  const handleSelectEvent = (id) => {
    setSelectedId(id)
    setScanCount(0)
  }

  const scanState = scanCount === 0 ? 'ready' : scanCount === 1 ? 'valid' : 'duplicate'

  return (
    <section id="live-demo" className="section" style={{ paddingTop: 28 }}>
      <div className="section-header">
        <span className="section-eyebrow">Interactive Preview</span>
        <h2 className="section-title">Digital passes &amp; duplicate-proof QR entry</h2>
        <p className="section-desc">
          Pick an event to preview a free ticket pass, then simulate a gate scan.
        </p>
      </div>

      <div className="event-picker event-picker--centered" role="tablist" aria-label="Sample events">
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

      <div className="demo-stage">
        {/* Left: Illustrated Perforated Ticket Pass */}
        <div className="ticket-stub">
          <div className="ticket-lanyard" aria-hidden="true" />
          <div className="ticket-stub__top">
            <EventArtwork eventId={activeEvent.id} />
            <div style={{ flex: 1 }}>
              <span className="mini-pill mini-pill--light" style={{ display: 'inline-block', marginBottom: 6 }}>
                FREE PASS
              </span>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.18rem', letterSpacing: '-0.02em' }}>
                {activeEvent.title}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3, fontSize: '0.82rem', color: '#475569' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={13} color="#0972ea" />
                  {activeEvent.venue}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Clock size={13} color="#0972ea" />
                  {activeEvent.date}
                </span>
              </div>
            </div>
          </div>

          <div className="ticket-perf" aria-hidden="true">
            <span className="perf-notch perf-notch--left" />
            <span className="perf-line" />
            <span className="perf-notch perf-notch--right" />
          </div>

          <div className="ticket-stub__bottom">
            <div>
              <div style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Attendee
              </div>
              <div style={{ fontSize: '1.02rem', fontWeight: 600, margin: '2px 0 4px' }}>
                {activeEvent.attendee}
              </div>
              <div style={{ fontSize: '0.76rem', color: '#64748b' }}>{activeEvent.limit}</div>
            </div>

            <div className="ticket-id-pill">#{activeEvent.ticketCode}</div>
          </div>
        </div>

        {/* Right: Illustrated Gate Scanner */}
        <div className="scanner-showcase">
          <ScannerIllustration scanState={scanState} ticketCode={activeEvent.ticketCode} />

          <div className="scanner-readout">
            {scanState === 'ready' && (
              <span className="scan-badge scan-badge--ready">
                <ScanLine size={14} /> Ready to scan
              </span>
            )}
            {scanState === 'valid' && (
              <span className="scan-badge scan-badge--valid">
                <CheckCircle2 size={14} /> Verified · Entry Granted
              </span>
            )}
            {scanState === 'duplicate' && (
              <span className="scan-badge scan-badge--duplicate">
                <ShieldAlert size={14} /> Duplicate Blocked
              </span>
            )}

            <p className="scanner-caption">
              {scanState === 'ready' && `Scan #${activeEvent.ticketCode} to verify guest entry.`}
              {scanState === 'valid' && `Welcome, ${activeEvent.attendee}. Pass marked as checked in.`}
              {scanState === 'duplicate' && `Pass #${activeEvent.ticketCode} was already scanned at the gate.`}
            </p>

            <div className="scan-actions">
              <button type="button" className="btn-scan" onClick={() => setScanCount((c) => c + 1)}>
                <ScanLine size={16} />
                <span>{scanCount === 0 ? 'Simulate QR Scan' : 'Scan Pass Again'}</span>
              </button>
              <button type="button" className="btn-reset-light" onClick={() => setScanCount(0)}>
                <RotateCcw size={14} />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
