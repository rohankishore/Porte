import { useMemo, useState } from 'react'
import {
  Calendar,
  CheckCircle2,
  Compass,
  LogOut,
  MapPin,
  PlusCircle,
  QrCode,
  Search,
  Ticket,
  User,
  X,
} from 'lucide-react'

const BASE_EVENTS = [
  {
    id: 'ev-1',
    title: 'Midnight Echoes Live',
    category: 'Concert',
    date: 'Sat, 27 Dec · 7:30 PM',
    venue: 'Riverside Amphitheatre',
    spotsLeft: 42,
    description: 'An open-air indie and electronic night with three local acts. Free entry with QR pass.',
  },
  {
    id: 'ev-2',
    title: 'Open Source Builders Night',
    category: 'Meetup',
    date: 'Thu, 8 Jan · 6:00 PM',
    venue: 'Civic Innovation Hub',
    spotsLeft: 18,
    description: 'Lightning demos, pizza, and casual networking for developers and designers.',
  },
  {
    id: 'ev-3',
    title: 'Analog Synth & Sound Lab',
    category: 'Workshop',
    date: 'Sun, 11 Jan · 2:00 PM',
    venue: 'Studio 4B, Arts District',
    spotsLeft: 7,
    description: 'Hands-on modular synth session. Beginners welcome, gear provided.',
  },
  {
    id: 'ev-4',
    title: 'Winter Design & Music Fest',
    category: 'Festival',
    date: 'Fri, 16 Jan · 4:00 PM',
    venue: 'North Quad Grounds',
    spotsLeft: 85,
    description: 'Student zines, live acoustic sets, and street food stalls all evening.',
  },
]

const CATEGORIES = ['All', 'Concert', 'Meetup', 'Workshop', 'Festival']
const CITY_OPTIONS = ['Bengaluru', 'Mumbai', 'Delhi', 'London', 'New York', 'San Francisco']

export default function HomeFeed({ user, onSignOut }) {
  const initialCity = user?.user_metadata?.city || 'Bengaluru'
  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Guest'

  const [activeTab, setActiveTab] = useState('explore')
  const [city, setCity] = useState(initialCity)
  const [citySheetOpen, setCitySheetOpen] = useState(false)
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [claimedIds, setClaimedIds] = useState(['ev-1'])
  const [customEvents, setCustomEvents] = useState([])

  // Host event form state
  const [newTitle, setNewTitle] = useState('')
  const [newVenue, setNewVenue] = useState('')
  const [newDate, setNewDate] = useState('')
  const [newCategory, setNewCategory] = useState('Concert')
  const [hostSuccess, setHostSuccess] = useState(false)

  const allEvents = useMemo(() => {
    const cityEvents = BASE_EVENTS.map((ev) => ({
      ...ev,
      city,
      venue: `${ev.venue} · ${city}`,
    }))
    return [...customEvents, ...cityEvents]
  }, [city, customEvents])

  const filteredEvents = useMemo(() => {
    return allEvents.filter((ev) => {
      const matchesCat = category === 'All' || ev.category === category
      const matchesQuery =
        !query.trim() ||
        ev.title.toLowerCase().includes(query.toLowerCase()) ||
        ev.venue.toLowerCase().includes(query.toLowerCase())
      return matchesCat && matchesQuery
    })
  }, [allEvents, category, query])

  const myPasses = useMemo(() => {
    return allEvents.filter((ev) => claimedIds.includes(ev.id))
  }, [allEvents, claimedIds])

  const handleClaimPass = (eventId) => {
    if (!claimedIds.includes(eventId)) {
      setClaimedIds((prev) => [...prev, eventId])
    }
  }

  const handleCreateEvent = (e) => {
    e.preventDefault()
    if (!newTitle.trim() || !newVenue.trim() || !newDate.trim()) return

    const created = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      date: newDate.trim(),
      venue: `${newVenue.trim()} · ${city}`,
      city,
      spotsLeft: 100,
      description: `Community-hosted free ${newCategory.toLowerCase()} in ${city}.`,
    }

    setCustomEvents((prev) => [created, ...prev])
    setNewTitle('')
    setNewVenue('')
    setNewDate('')
    setHostSuccess(true)
    setTimeout(() => {
      setHostSuccess(false)
      setActiveTab('explore')
    }, 1100)
  }

  const navItems = [
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'passes', label: 'Passes', icon: Ticket, badge: myPasses.length },
    { id: 'host', label: 'Host', icon: PlusCircle },
    { id: 'profile', label: 'Profile', icon: User },
  ]

  return (
    <div className="app-shell">
      {/* Desktop Sidebar */}
      <aside className="app-sidebar" aria-label="Sidebar navigation">
        <div className="sidebar-brand">
          <span className="sidebar-logo">
            <Ticket size={17} strokeWidth={2.3} />
          </span>
          <span>Porte</span>
        </div>

        <button
          type="button"
          className="sidebar-city"
          onClick={() => setCitySheetOpen(true)}
          title="Change city"
        >
          <MapPin size={14} color="#0972ea" />
          <span>{city}</span>
        </button>

        <nav className="sidebar-nav">
          {navItems.map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              type="button"
              className={`sidebar-item ${activeTab === id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(id)}
            >
              <Icon size={18} />
              <span>{label}</span>
              {badge > 0 && <span className="sidebar-badge">{badge}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="user-avatar">{displayName.charAt(0).toUpperCase()}</div>
            <div className="user-meta">
              <strong>{displayName}</strong>
              <span>{user?.email}</span>
            </div>
          </div>
          <button type="button" className="sidebar-logout" onClick={onSignOut}>
            <LogOut size={16} />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="app-main">
        {/* Top Bar */}
        <header className="feed-topbar">
          <div>
            <p className="feed-kicker">Events in</p>
            <button
              type="button"
              className="city-trigger"
              onClick={() => setCitySheetOpen(true)}
            >
              <MapPin size={18} color="#0972ea" />
              <span>{city}</span>
            </button>
          </div>

          <div className="feed-user-pill">
            <span>Hi, {displayName.split(' ')[0]}</span>
          </div>
        </header>

        {activeTab === 'explore' && (
          <div className="ios26-tab-view" key="explore">
            <div className="feed-controls">
              <div className="search-bar">
                <Search size={16} color="#64748b" />
                <input
                  type="search"
                  placeholder={`Search concerts, meetups in ${city}...`}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <div className="event-picker" style={{ marginBottom: 0 }}>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`event-chip ${category === cat ? 'is-active' : ''}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="feed-grid">
              {filteredEvents.map((ev) => {
                const isClaimed = claimedIds.includes(ev.id)
                return (
                  <article
                    key={ev.id}
                    className="feed-card"
                    onClick={() => setSelectedEvent(ev)}
                  >
                    <div className="feed-card__top">
                      <span className="mini-pill mini-pill--light">{ev.category}</span>
                      <span className="feed-spots">{ev.spotsLeft} spots left</span>
                    </div>

                    <h3>{ev.title}</h3>
                    <p className="feed-card__desc">{ev.description}</p>

                    <div className="feed-card__meta">
                      <span>
                        <Calendar size={14} color="#0972ea" />
                        {ev.date}
                      </span>
                      <span>
                        <MapPin size={14} color="#0972ea" />
                        {ev.venue}
                      </span>
                    </div>

                    <div className="feed-card__footer">
                      <span className="free-tag">Free Entry</span>
                      <span className={`pass-pill ${isClaimed ? 'is-claimed' : ''}`}>
                        {isClaimed ? 'Pass Claimed' : 'Get QR Pass'}
                      </span>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        )}

        {activeTab === 'passes' && (
          <div className="ios26-tab-view" key="passes">
            <h2 className="feed-section-title">Your QR Passes</h2>
            {myPasses.length === 0 ? (
              <div className="empty-state">
                <Ticket size={28} color="#60a5fa" />
                <p>No passes yet. Explore events in {city} to claim a free QR pass.</p>
              </div>
            ) : (
              <div className="passes-grid">
                {myPasses.map((ev, idx) => (
                  <div key={ev.id} className="ticket-stub">
                    <div className="ticket-lanyard" aria-hidden="true" />
                    <div className="ticket-stub__top" style={{ justifyContent: 'space-between' }}>
                      <div>
                        <span className="mini-pill mini-pill--light" style={{ marginBottom: 6, display: 'inline-block' }}>
                          {ev.category}
                        </span>
                        <h3 style={{ margin: '0 0 6px', fontSize: '1.12rem' }}>{ev.title}</h3>
                        <div style={{ fontSize: '0.82rem', color: '#475569' }}>{ev.date}</div>
                        <div style={{ fontSize: '0.82rem', color: '#475569' }}>{ev.venue}</div>
                      </div>
                      <div className="qr-box" style={{ width: 84, height: 84 }}>
                        <QrCode size={60} strokeWidth={1.6} />
                      </div>
                    </div>
                    <div className="ticket-perf" aria-hidden="true">
                      <span className="perf-notch perf-notch--left" />
                      <span className="perf-line" />
                      <span className="perf-notch perf-notch--right" />
                    </div>
                    <div className="ticket-stub__bottom">
                      <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>{displayName}</span>
                      <span className="ticket-id-pill">#PRT-{8490 + idx}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'host' && (
          <div className="ios26-tab-view" key="host">
            <h2 className="feed-section-title">Host a Free Event in {city}</h2>
            <form onSubmit={handleCreateEvent} className="host-form-card">
              <label className="auth-field">
                <span>Event Name</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rooftop Acoustic Session"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
              </label>

              <label className="auth-field">
                <span>Category</span>
                <select value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>
                  {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="auth-field">
                <span>Venue</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Koramangala Social"
                  value={newVenue}
                  onChange={(e) => setNewVenue(e.target.value)}
                />
              </label>

              <label className="auth-field">
                <span>Date &amp; Time</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sat, 24 Jan · 7:00 PM"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                />
              </label>

              {hostSuccess && (
                <div className="auth-alert auth-alert--success">
                  Event published to {city}!
                </div>
              )}

              <button type="submit" className="auth-submit">
                <PlusCircle size={16} />
                <span>Publish Free Event</span>
              </button>
            </form>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="ios26-tab-view" key="profile">
            <h2 className="feed-section-title">Your Profile</h2>
            <div className="profile-card">
              <div className="user-avatar user-avatar--lg">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <h3>{displayName}</h3>
              <p>{user?.email}</p>
              <div className="summary-pill" style={{ justifyContent: 'center', margin: '14px 0 20px' }}>
                <MapPin size={15} color="#0972ea" />
                <span>{city}</span>
              </div>
              <button type="button" className="auth-submit" onClick={onSignOut} style={{ background: '#0f172a' }}>
                <LogOut size={16} />
                <span>Log out</span>
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Mobile iOS 26 Liquid Glass Bottom Dock */}
      <nav className="ios26-dock" aria-label="Mobile navigation">
        {navItems.map(({ id, label, icon: Icon, badge }) => (
          <button
            key={id}
            type="button"
            className={`ios26-dock__item ${activeTab === id ? 'is-active' : ''}`}
            onClick={() => setActiveTab(id)}
          >
            <span className="ios26-dock__icon">
              <Icon size={20} />
              {badge > 0 && <span className="dock-badge">{badge}</span>}
            </span>
            <span className="ios26-dock__label">{label}</span>
          </button>
        ))}
      </nav>

      {/* iOS 26 Popup Sheet: Event Details */}
      {selectedEvent && (
        <div
          className="auth-backdrop ios26-sheet-backdrop"
          onClick={() => setSelectedEvent(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="auth-modal ios26-popup-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ios26-grabber" aria-hidden="true" />
            <button
              type="button"
              className="auth-close"
              onClick={() => setSelectedEvent(null)}
              aria-label="Close event details"
            >
              <X size={18} />
            </button>

            <span className="mini-pill mini-pill--light" style={{ display: 'inline-block', marginBottom: 10 }}>
              {selectedEvent.category} · Free Entry
            </span>
            <h3 style={{ margin: '0 0 8px', fontSize: '1.35rem' }}>{selectedEvent.title}</h3>
            <p style={{ margin: '0 0 16px', color: '#475569', fontSize: '0.92rem', lineHeight: 1.5 }}>
              {selectedEvent.description}
            </p>

            <div className="sheet-meta">
              <div>
                <Calendar size={15} color="#0972ea" />
                <span>{selectedEvent.date}</span>
              </div>
              <div>
                <MapPin size={15} color="#0972ea" />
                <span>{selectedEvent.venue}</span>
              </div>
            </div>

            {claimedIds.includes(selectedEvent.id) ? (
              <button
                type="button"
                className="auth-submit"
                style={{ background: '#10b981' }}
                onClick={() => {
                  setSelectedEvent(null)
                  setActiveTab('passes')
                }}
              >
                <CheckCircle2 size={17} />
                <span>View QR Pass</span>
              </button>
            ) : (
              <button
                type="button"
                className="auth-submit"
                onClick={() => handleClaimPass(selectedEvent.id)}
              >
                <Ticket size={17} />
                <span>Claim Free QR Pass</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* iOS 26 Popup Sheet: City Switcher */}
      {citySheetOpen && (
        <div
          className="auth-backdrop ios26-sheet-backdrop"
          onClick={() => setCitySheetOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="auth-modal ios26-popup-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ios26-grabber" aria-hidden="true" />
            <button
              type="button"
              className="auth-close"
              onClick={() => setCitySheetOpen(false)}
              aria-label="Close city picker"
            >
              <X size={18} />
            </button>
            <h3 style={{ margin: '0 0 6px', fontSize: '1.25rem' }}>Switch City</h3>
            <p style={{ margin: '0 0 16px', fontSize: '0.88rem', color: '#64748b' }}>
              Browse free events happening near you.
            </p>
            <div className="city-chips">
              {CITY_OPTIONS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`city-chip ${city === c ? 'is-selected' : ''}`}
                  onClick={() => {
                    setCity(c)
                    setCitySheetOpen(false)
                  }}
                >
                  <MapPin size={13} />
                  <span>{c}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
