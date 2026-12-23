import { Code2, Lock, Server } from 'lucide-react'

const PILLARS = [
  {
    icon: Server,
    title: 'Self-Hosting First',
    description:
      'Deploy Porte on your own infrastructure for full control over event data, attendee lists, and uptime.',
  },
  {
    icon: Lock,
    title: 'Privacy at its Core',
    description:
      'No third-party ad trackers or data reselling. Collect only what you need to run your event smoothly.',
  },
  {
    icon: Code2,
    title: 'Completely Open Source',
    description:
      'Inspect, customise, and contribute to the platform openly — built for communities, clubs, and institutions.',
  },
]

export default function OpenSourceSection() {
  return (
    <section id="open-source" className="section">
      <div className="section-header">
        <span className="section-eyebrow">Built for Communities</span>
        <h2 className="section-title">Open-source ticketing without lock-in</h2>
        <p className="section-desc">
          Designed for independent organisers, student societies, and local venues that want simple,
          privacy-respecting access management.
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
