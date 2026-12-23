import { CalendarPlus, LayoutDashboard, QrCode, ScanLine, UserPlus } from 'lucide-react'

const STEPS = [
  {
    num: '01',
    icon: CalendarPlus,
    title: 'Create an Event',
    description:
      'Publish concerts, meetups, or campus workshops with venue details, schedules, and registration limits.',
  },
  {
    num: '02',
    icon: UserPlus,
    title: 'Register for Free',
    description:
      'Attendees browse published events and register in seconds — no payment friction, built for free events.',
  },
  {
    num: '03',
    icon: QrCode,
    title: 'Receive Your Ticket',
    description:
      'Every registrant gets a unique digital admission pass with a scannable QR code ready for the venue.',
  },
  {
    num: '04',
    icon: ScanLine,
    title: 'Verify Entry',
    description:
      'Organisers and authorised volunteers scan QR passes at the door to validate authenticity and prevent duplicates.',
  },
  {
    num: '05',
    icon: LayoutDashboard,
    title: 'Manage Your Event',
    description:
      'Track registrations, live attendance, and gate check-ins from a single centralised dashboard.',
  },
]

function EntryAnimationScene() {
  return (
    <div className="step-card--scene" aria-label="Animated illustration of an attendee scanning a QR ticket to enter an event">
      <div className="scene-meta">
        <span className="section-eyebrow" style={{ marginBottom: 4 }}>
          Live Gate Flow
        </span>
        <h3>Scan, verify &amp; step right in</h3>
        <p>
          Attendees present their QR pass at the door; Porte verifies it in milliseconds and opens
          entry.
        </p>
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
          {/* Soft floor shadow */}
          <ellipse cx="230" cy="166" rx="195" ry="10" fill="#DBEAFE" />

          {/* Event Archway / Venue Entrance on the right */}
          <g>
            <rect x="296" y="28" width="128" height="134" rx="18" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="2" />
            <rect x="310" y="54" width="100" height="108" rx="12" fill="#EFF6FF" />
            {/* Venue banner */}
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
            {/* Music / stage glow inside venue */}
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
            {/* Gate barrier arm (rotates open on verify) */}
            <g className="anim-gate-arm">
              <rect x="256" y="108" width="52" height="8" rx="4" fill="#1D8AF8" />
              <rect x="288" y="108" width="12" height="8" rx="2" fill="#93C5FD" />
            </g>

            {/* Scanner Pedestal */}
            <rect x="234" y="88" width="32" height="76" rx="10" fill="#0F172A" />
            {/* Scanner screen / lens */}
            <rect x="239" y="96" width="22" height="24" rx="5" fill="#1E293B" />
            {/* Status LED */}
            <circle cx="250" cy="92" r="3" className="anim-led" fill="#1D8AF8" />

            {/* Scanning laser beam */}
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
              {/* Legs */}
              <rect x="116" y="132" width="10" height="30" rx="5" fill="#0F172A" />
              <rect x="131" y="132" width="10" height="30" rx="5" fill="#1E293B" />
              {/* Shoes */}
              <rect x="115" y="156" width="15" height="7" rx="3.5" fill="#0972EA" />
              <rect x="131" y="156" width="15" height="7" rx="3.5" fill="#0972EA" />

              {/* Torso (hoodie/jacket in Porte sky blue) */}
              <rect x="108" y="84" width="40" height="52" rx="14" fill="#1D8AF8" />
              {/* Subtle backpack */}
              <rect x="100" y="90" width="12" height="34" rx="6" fill="#0972EA" />

              {/* Head */}
              <circle cx="129" cy="64" r="16" fill="#FDE68A" />
              {/* Hair */}
              <path
                d="M113 62C113 52 121 46 130 46C139 46 145 52 145 60C140 56 133 55 125 56C119 57 115 59 113 62Z"
                fill="#0F172A"
              />
              {/* Eye */}
              <circle cx="136" cy="64" r="2" fill="#0F172A" />
              {/* Smile */}
              <path
                d="M133 70C135 72 138 72 140 70"
                stroke="#0F172A"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              {/* Arm & Phone holding QR pass */}
              <g className="anim-phone">
                <path
                  d="M136 96L156 108L170 102"
                  stroke="#1D8AF8"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Smartphone */}
                <rect x="166" y="84" width="24" height="36" rx="5" fill="#0F172A" />
                <rect x="169" y="88" width="18" height="28" rx="3" fill="#FFFFFF" />
                {/* Mini QR code on phone screen */}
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
          Streamlined registration and QR access control for organisers, communities, and
          institutions.
        </p>
      </div>

      <div className="steps-grid">
        {STEPS.map(({ num, icon: Icon, title, description }) => (
          <article key={num} className="step-card">
            <div className="step-top">
              <div className="step-icon" aria-hidden="true">
                <Icon size={20} />
              </div>
              <span className="step-num">{num}</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}

        <EntryAnimationScene />
      </div>
    </section>
  )
}
