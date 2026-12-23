import { CalendarPlus, LayoutDashboard, QrCode, ScanLine, UserPlus } from 'lucide-react'

const STEPS = [
  {
    id: 'create',
    icon: CalendarPlus,
    title: 'Create an Event',
    description: 'Set venue, schedule, and registration limits in minutes.',
    hasArrow: true,
  },
  {
    id: 'register',
    icon: UserPlus,
    title: 'Register for Free',
    description: 'Attendees browse events and claim free passes instantly.',
    hasArrow: true,
  },
  {
    id: 'ticket',
    icon: QrCode,
    title: 'Receive Your Ticket',
    description: 'Every guest gets a unique QR admission pass.',
    hasArrow: true,
  },
  {
    id: 'verify',
    icon: ScanLine,
    title: 'Verify Entry',
    description: 'Scan QR codes at the door to block duplicate entries.',
    hasArrow: false,
  },
  {
    id: 'manage',
    icon: LayoutDashboard,
    title: 'Manage Your Event',
    description: 'Track registrations and live check-ins in one dashboard.',
    hasArrow: true,
  },
]

function SquigglyArrow() {
  return (
    <svg
      className="squiggly-arrow"
      viewBox="0 0 36 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 13C7 6 12 18 18 11C22 6 26 14 32 10"
        stroke="#60A5FA"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M27 6L33 9.8L29.2 15.2"
        stroke="#60A5FA"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function EntryAnimationScene() {
  return (
    <div
      className="step-card--scene"
      aria-label="Animated illustration of an attendee scanning a QR ticket to enter an event"
    >
      <div className="scene-meta">
        <span className="section-eyebrow" style={{ marginBottom: 4 }}>
          Live Gate Flow
        </span>
        <h3>Scan, verify &amp; step right in</h3>
        <p>Present a QR pass at the door. Porte verifies it in milliseconds and opens entry.</p>
      </div>

      <div className="scene-stage">
        <svg
          className="entry-svg"
          viewBox="0 0 460 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Character scanning QR ticket at event entrance"
        >
          <ellipse cx="230" cy="166" rx="195" ry="10" fill="#DBEAFE" />

          {/* Event Archway / Venue Entrance */}
          <g>
            <rect
              x="296"
              y="28"
              width="128"
              height="134"
              rx="18"
              fill="#FFFFFF"
              stroke="#BFDBFE"
              strokeWidth="2"
            />
            <rect x="310" y="54" width="100" height="108" rx="12" fill="#EFF6FF" />
            <rect x="322" y="36" width="76" height="14" rx="7" fill="#0972EA" />
            <text
              x="360"
              y="46"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="7.5"
              fontWeight="700"
              fontFamily="Inter, sans-serif"
              letterSpacing="0.06em"
            >
              PORTE LIVE
            </text>
            <circle cx="360" cy="96" r="24" fill="#DBEAFE" opacity="0.7" />
            <path
              d="M353 103V88L368 85V100"
              stroke="#1D8AF8"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="350" cy="104" r="4" fill="#1D8AF8" />
            <circle cx="365" cy="101" r="4" fill="#1D8AF8" />
          </g>

          {/* Gate Turnstile & QR Scanner Pedestal */}
          <g>
            <g className="anim-gate-arm">
              <rect x="256" y="108" width="52" height="8" rx="4" fill="#1D8AF8" />
              <rect x="288" y="108" width="12" height="8" rx="2" fill="#93C5FD" />
            </g>

            <rect x="234" y="88" width="32" height="76" rx="10" fill="#0F172A" />
            <rect x="239" y="96" width="22" height="24" rx="5" fill="#1E293B" />
            <circle cx="250" cy="92" r="3" className="anim-led" fill="#1D8AF8" />

            <rect
              x="212"
              y="106"
              width="34"
              height="3"
              rx="1.5"
              fill="#38BDF8"
              className="anim-laser"
            />
          </g>

          {/* Verified Badge Pop-up */}
          <g className="anim-verified">
            <rect x="206" y="34" width="102" height="28" rx="14" fill="#10B981" />
            <circle cx="222" cy="48" r="7" fill="#FFFFFF" />
            <path
              d="M219 48L221.2 50.2L225.5 45.8"
              stroke="#10B981"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="265"
              y="51.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="Inter, sans-serif"
            >
              ENTRY VALID
            </text>
          </g>

          {/* Attendee Character */}
          <g className="anim-char">
            <g className="anim-bob">
              <rect x="116" y="132" width="10" height="30" rx="5" fill="#0F172A" />
              <rect x="131" y="132" width="10" height="30" rx="5" fill="#1E293B" />
              <rect x="115" y="156" width="15" height="7" rx="3.5" fill="#0972EA" />
              <rect x="131" y="156" width="15" height="7" rx="3.5" fill="#0972EA" />

              <rect x="108" y="84" width="40" height="52" rx="14" fill="#1D8AF8" />
              <rect x="100" y="90" width="12" height="34" rx="6" fill="#0972EA" />

              <circle cx="129" cy="64" r="16" fill="#FDE68A" />
              <path
                d="M113 62C113 52 121 46 130 46C139 46 145 52 145 60C140 56 133 55 125 56C119 57 115 59 113 62Z"
                fill="#0F172A"
              />
              <circle cx="136" cy="64" r="2" fill="#0F172A" />
              <path
                d="M133 70C135 72 138 72 140 70"
                stroke="#0F172A"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              <g className="anim-phone">
                <path
                  d="M136 96L156 108L170 102"
                  stroke="#1D8AF8"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="166" y="84" width="24" height="36" rx="5" fill="#0F172A" />
                <rect x="169" y="88" width="18" height="28" rx="3" fill="#FFFFFF" />
                <rect x="172" y="93" width="5" height="5" rx="1" fill="#0F172A" />
                <rect x="179" y="93" width="5" height="5" rx="1" fill="#0F172A" />
                <rect x="172" y="100" width="5" height="5" rx="1" fill="#0F172A" />
                <rect x="179" y="100" width="2" height="2" fill="#0972EA" />
                <rect x="182" y="103" width="2" height="2" fill="#0972EA" />
                <rect x="173" y="108" width="10" height="2.5" rx="1.25" fill="#60A5FA" />
              </g>
            </g>
          </g>
        </svg>
      </div>
    </div>
  )
}

export default function WorkflowSection() {
  return (
    <section id="how-it-works" className="section">
      <div className="section-header">
        <span className="section-eyebrow">How Porte Works</span>
        <h2 className="section-title">From event creation to door check-in</h2>
        <p className="section-desc">
          Simple registration and QR access control for organisers and communities.
        </p>
      </div>

      <div className="steps-grid">
        {STEPS.map(({ id, icon: Icon, title, description, hasArrow }) => (
          <article key={id} className="step-card">
            <div className="step-top">
              <div className="step-icon" aria-hidden="true">
                <Icon size={20} />
              </div>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            {hasArrow && <SquigglyArrow />}
          </article>
        ))}

        <EntryAnimationScene />
      </div>
    </section>
  )
}
