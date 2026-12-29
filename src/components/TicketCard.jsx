import { useState } from 'react'
import { CheckCircle2, Maximize2, MoreVertical, Sparkles, X } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { DEFAULT_COVER_IMAGE } from '../data/mockEvents'

export default function TicketCard({
  ticket,
  event,
  holderName,
  isPrinting = false,
  onSimulateTear,
}) {
  const [qrExpanded, setQrExpanded] = useState(false)
  const isTorn = Boolean(ticket.checked_in)
  const qrPayload = JSON.stringify({
    code: ticket.ticket_code,
    eventId: ticket.event_id,
  })

  return (
    <div className={`ticket-printer-wrap ${isPrinting ? 'is-printing' : ''}`}>
      {/* Thermal / Digital Printer Head Slot */}
      {isPrinting && (
        <div className="printer-head" aria-hidden="true">
          <div className="printer-dots">
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>
          <div className="printer-slot-bar">
            <span className="printer-rivet" />
            <div className="printer-slot-opening">
              <span className="printer-slot-led" />
              <span>PRINTING PASS...</span>
            </div>
            <span className="printer-rivet" />
          </div>
        </div>
      )}

      {/* Clipped Feed Viewport so ticket gradually prints down out of the slot */}
      <div className={`printer-feed-viewport ${isPrinting ? 'is-printing' : ''}`}>
        <article className={`print-ticket ${isPrinting ? 'print-ticket--printing' : ''}`}>
          {/* Top diamond/dot perforation */}
          <div className="print-ticket__diamonds" aria-hidden="true" />

          {/* Side punch notches */}
          <span className="print-notch print-notch--tl" aria-hidden="true" />
          <span className="print-notch print-notch--tr" aria-hidden="true" />

          <div className="print-ticket__frame">
            <div className="print-stars" aria-hidden="true">
              ★ ★ ★ ★ ★
            </div>

            <div className="print-ticket__hero">
              <img
                src={event?.cover_image_url || DEFAULT_COVER_IMAGE}
                alt={event?.title || 'Event cover'}
              />
              <div className="print-ticket__hero-scrim" />

              <button
                type="button"
                className="ref-ticket__menu"
                onClick={() => onSimulateTear && onSimulateTear(ticket)}
                title="Test live QR tear-off"
                aria-label="Ticket options"
              >
                <MoreVertical size={15} />
              </button>

              {isTorn ? (
                <span className="ref-ticket__status ref-ticket__status--torn">
                  <CheckCircle2 size={12} />
                  <span>Checked In</span>
                </span>
              ) : (
                <span className="ref-ticket__status">
                  <Sparkles size={12} />
                  <span>Free Pass</span>
                </span>
              )}
            </div>

            <h3 className="print-ticket__title">{event?.title || 'Porte Event'}</h3>
            <div className="print-ticket__city">
              {event?.city || 'Free Entry'} · {event?.venue || 'Main Venue'}
            </div>

            <div className="print-stars" aria-hidden="true">
              ★ ★ ★ ★ ★
            </div>

            {/* Bottom info strip matching reference (date block + holder + ID) */}
            <div className="print-ticket__strip">
              <div className="print-strip-date">
                <strong>{event?.day_num || '27'}</strong>
                <span>{event?.day_label || 'SAT'}</span>
              </div>
              <div className="print-strip-meta">
                <span>{event?.event_date || '27 Dec, 2026'} · {event?.event_time || '7:30 PM'}</span>
                <strong>{holderName || ticket.holder_name}</strong>
              </div>
            </div>
          </div>

          {/* Perforation between main ticket and QR stub */}
          <div className="print-ticket__perf" aria-hidden="true">
            <span className="print-notch print-notch--ml" />
            <span className="print-dash" />
            <span className="print-notch print-notch--mr" />
          </div>

          {/* QR Stub — tears off live in realtime when host scans */}
          <div className={`ref-ticket__stub print-ticket__stub ${isTorn ? 'is-torn' : ''}`}>
            <button
              type="button"
              className="ref-ticket__qr-wrap ref-ticket__qr-btn"
              onClick={() => setQrExpanded(true)}
              aria-label="Expand QR code"
              title="Tap to enlarge QR code"
            >
              <QRCodeSVG
                value={qrPayload}
                size={84}
                bgColor="#ffffff"
                fgColor="#0f172a"
                level="M"
              />
              <span className="qr-zoom-badge" aria-hidden="true">
                <Maximize2 size={10} />
              </span>
            </button>
            <div className="ref-ticket__stub-info">
              <span className="ref-label">Scan at Gate · Tap QR to enlarge</span>
              <strong>{ticket.ticket_code}</strong>
              <p>Present this QR code to the host at entry.</p>
            </div>
          </div>

          {isTorn && (
            <div className="torn-stamp" role="status">
              <CheckCircle2 size={18} />
              <div>
                <strong>Ticket Torn &amp; Verified</strong>
                <span>Entry granted in real time</span>
              </div>
            </div>
          )}

          <div className="print-ticket__diamonds" aria-hidden="true" />
        </article>
      </div>

      {qrExpanded && (
        <div
          className="qr-lightbox-backdrop"
          onClick={() => setQrExpanded(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Expanded QR code"
        >
          <div className="qr-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="auth-close"
              onClick={() => setQrExpanded(false)}
              aria-label="Close expanded QR"
            >
              <X size={18} />
            </button>
            <span className="section-eyebrow" style={{ marginBottom: 10 }}>
              Gate Pass QR
            </span>
            <div className="qr-lightbox-box">
              <QRCodeSVG
                value={qrPayload}
                size={230}
                bgColor="#ffffff"
                fgColor="#0f172a"
                level="H"
              />
            </div>
            <strong className="qr-lightbox-code">{ticket.ticket_code}</strong>
            <p className="qr-lightbox-sub">{event?.title || 'Porte Event'}</p>
          </div>
        </div>
      )}
    </div>
  )
}
