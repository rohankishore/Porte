import { CheckCircle2, MoreVertical, Sparkles } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'

export default function TicketCard({
  ticket,
  event,
  holderName,
  isPrinting = false,
  onSimulateTear,
}) {
  const isTorn = Boolean(ticket.checked_in)

  return (
    <div className={`ticket-printer-wrap ${isPrinting ? 'is-printing' : ''}`}>
      {isPrinting && (
        <div className="printer-slot" aria-hidden="true">
          <div className="printer-slot__led" />
          <span>Printing your digital pass...</span>
        </div>
      )}

      <article className={`ref-ticket ${isPrinting ? 'ref-ticket--printing' : ''}`}>
        {/* Top Cover Image Banner matching reference */}
        <div className="ref-ticket__hero">
          <img
            src={
              event?.cover_image_url ||
              'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80'
            }
            alt={event?.title || 'Event cover'}
          />
          <div className="ref-ticket__hero-scrim" />

          <button
            type="button"
            className="ref-ticket__menu"
            onClick={() => onSimulateTear && onSimulateTear(ticket)}
            title="Test live QR tear-off"
            aria-label="Ticket options"
          >
            <MoreVertical size={16} />
          </button>

          {isTorn ? (
            <span className="ref-ticket__status ref-ticket__status--torn">
              <CheckCircle2 size={13} />
              <span>Checked In</span>
            </span>
          ) : (
            <span className="ref-ticket__status">
              <Sparkles size={12} />
              <span>Free Pass</span>
            </span>
          )}

          <h3 className="ref-ticket__title">{event?.title || 'Porte Event'}</h3>
        </div>

        {/* 2-Column Metadata Grid matching reference */}
        <div className="ref-ticket__grid">
          <div>
            <span className="ref-label">Date</span>
            <strong>{event?.event_date || '27 Dec, 2026'}</strong>
          </div>
          <div>
            <span className="ref-label">Time</span>
            <strong>{event?.event_time || '7:30 PM'}</strong>
          </div>
          <div>
            <span className="ref-label">Venue</span>
            <strong>{event?.venue || 'Main Hall'}</strong>
          </div>
          <div>
            <span className="ref-label">Admission</span>
            <strong>Free General</strong>
          </div>
          <div>
            <span className="ref-label">Ticket holder</span>
            <strong>{holderName || ticket.holder_name}</strong>
          </div>
          <div>
            <span className="ref-label">Issued to</span>
            <strong style={{ fontFamily: 'ui-monospace, monospace' }}>ID: {ticket.ticket_code}</strong>
          </div>
        </div>

        {/* Perforation Divider */}
        <div className="ref-ticket__perf" aria-hidden="true">
          <span className="ref-notch ref-notch--left" />
          <span className="ref-dash" />
          <span className="ref-notch ref-notch--right" />
        </div>

        {/* Bottom QR Stub — Tears off live in realtime when host scans */}
        <div className={`ref-ticket__stub ${isTorn ? 'is-torn' : ''}`}>
          <div className="ref-ticket__qr-wrap">
            <QRCodeSVG
              value={JSON.stringify({
                code: ticket.ticket_code,
                eventId: ticket.event_id,
              })}
              size={92}
              bgColor="#ffffff"
              fgColor="#0f172a"
              level="M"
            />
          </div>
          <div className="ref-ticket__stub-info">
            <span className="ref-label">Scan at Gate</span>
            <strong>{ticket.ticket_code}</strong>
            <p>Present this QR code to the host or volunteer at entry.</p>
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
      </article>
    </div>
  )
}
