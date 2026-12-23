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
      </div>
    </section>
  )
}
