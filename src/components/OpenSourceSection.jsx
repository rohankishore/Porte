import { Code2, Lock, Server } from 'lucide-react'

const PILLARS = [
  {
    icon: Server,
    title: 'Self-Hosting First',
    description: 'Host Porte on your own servers with full control over event and attendee data.',
  },
  {
    icon: Lock,
    title: 'Privacy at its Core',
    description: 'No third-party trackers or data reselling. Collect only what your event needs.',
  },
  {
    icon: Code2,
    title: 'Completely Open Source',
    description: 'Inspect, customise, and contribute freely. Built for communities and venues.',
  },
]

export default function OpenSourceSection() {
  return (
    <section id="open-source" className="section">
      <div className="section-header">
        <span className="section-eyebrow">Built for Communities</span>
        <h2 className="section-title">Open-source ticketing without lock-in</h2>
        <p className="section-desc">
          Simple, privacy-respecting access management for organisers, clubs, and venues.
        </p>
      </div>

      <div className="pillars-grid">
        {PILLARS.map(({ icon: Icon, title, description }) => (
          <article key={title} className="pillar-card">
            <div className="pillar-icon" aria-hidden="true">
              <Icon size={21} />
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
