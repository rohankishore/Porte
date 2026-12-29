import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  Calendar,
  Camera,
  ChevronDown,
  Compass,
  ImagePlus,
  LogOut,
  MapPin,
  PlusCircle,
  QrCode,
  ScanLine,
  Search,
  Star,
  Ticket,
  Upload,
  User,
  Video,
  X,
} from 'lucide-react'
import { supabase } from '../lib/supabase'
import {
  CATEGORIES,
  CITY_OPTIONS,
  DATE_RAIL,
  DEFAULT_COVER_IMAGE,
  generateTicketCode,
  getYoutubeEmbedUrl,
} from '../data/mockEvents'
import TicketCard from './TicketCard'
import HostScannerModal from './HostScannerModal'

export default function HomeFeed({ user, onSignOut }) {
  const initialCity = user?.user_metadata?.city || 'Bengaluru'
  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Guest'

  const [activeTab, setActiveTab] = useState('explore')
  const [dockGliding, setDockGliding] = useState(false)
  const [city, setCity] = useState(initialCity)
  const [citySheetOpen, setCitySheetOpen] = useState(false)
  const [category, setCategory] = useState('All')
  const [selectedDay, setSelectedDay] = useState('all')
  const [showSearch, setShowSearch] = useState(false)
  const [onlyStarred, setOnlyStarred] = useState(false)
  const [starredIds, setStarredIds] = useState([])
  const [query, setQuery] = useState('')

  const [dbEvents, setDbEvents] = useState([])
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [tickets, setTickets] = useState([])
  const [printingTicketId, setPrintingTicketId] = useState(null)
  const [expandedTicketId, setExpandedTicketId] = useState(null)
  const [scannerOpen, setScannerOpen] = useState(false)

  const [avatarUrl, setAvatarUrl] = useState(user?.user_metadata?.avatar_url || '')
  const [avatarUploading, setAvatarUploading] = useState(false)

  // Host Event Form
  const [newTitle, setNewTitle] = useState('')
  const [newVenue, setNewVenue] = useState('')
  const [newDate, setNewDate] = useState('24 Jan, 2027')
  const [newTime, setNewTime] = useState('7:30 PM')
  const [newCategory, setNewCategory] = useState('Concerts')
  const [newDescription, setNewDescription] = useState('')
  const [newLongDescription, setNewLongDescription] = useState('')
  const [newYoutubeUrl, setNewYoutubeUrl] = useState('')
  const [coverFile, setCoverFile] = useState(null)
  const [coverPreview, setCoverPreview] = useState('')
  const [galleryFiles, setGalleryFiles] = useState([])
  const [galleryPreviews, setGalleryPreviews] = useState([])
  const [hostBusy, setHostBusy] = useState(false)
  const [hostMessage, setHostMessage] = useState('')

  // Fetch events & user tickets from Supabase + subscribe to Realtime ticket updates
  useEffect(() => {
    if (!supabase || !user?.id) return

    let active = true

    async function loadData() {
      const { data: evData } = await supabase
        .from('events')
        .select('*')
        .order('created_at', { ascending: false })

      if (active && evData) {
        setDbEvents(evData)
      }

      const { data: tkData } = await supabase
        .from('tickets')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (active && tkData && tkData.length > 0) {
        setTickets(tkData)
      }
    }

    loadData()

    const channel = supabase
      .channel(`tickets-live-${user.id}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'tickets',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          const updated = payload.new
          setTickets((prev) =>
            prev.map((t) => (t.id === updated.id ? { ...t, ...updated } : t))
          )
        }
      )
      .subscribe()

    return () => {
      active = false
      supabase.removeChannel(channel)
    }
  }, [user?.id])

  const allEvents = useMemo(() => {
    return dbEvents.filter(
      (ev) => !ev.city || ev.city.toLowerCase() === city.toLowerCase()
    )
  }, [city, dbEvents])

  const filteredEvents = useMemo(() => {
    return allEvents.filter((ev) => {
      const matchesCat = category === 'All' || ev.category === category
      const matchesDay = selectedDay === 'all' || ev.day_num === selectedDay
      const matchesStar = !onlyStarred || starredIds.includes(ev.id)
      const matchesQuery =
        !query.trim() ||
        ev.title.toLowerCase().includes(query.toLowerCase()) ||
        ev.venue.toLowerCase().includes(query.toLowerCase())
      return matchesCat && matchesDay && matchesStar && matchesQuery
    })
  }, [allEvents, category, selectedDay, onlyStarred, starredIds, query])

  const toggleStar = (e, eventId) => {
    e.stopPropagation()
    setStarredIds((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    )
  }

  const handleBookTicket = async (ev) => {
    const existing = tickets.find((t) => t.event_id === ev.id)
    if (existing) {
      setSelectedEvent(null)
      setActiveTab('passes')
      return
    }

    const ticketCode = generateTicketCode()
    let createdTicket = {
      id: `local-${Date.now()}`,
      event_id: ev.id,
      user_id: user?.id || 'local',
      holder_name: displayName,
      ticket_code: ticketCode,
      checked_in: false,
    }

    // Persist to Supabase if user is signed in
    if (supabase && user?.id) {
      const { data, error } = await supabase
        .from('tickets')
        .insert({
          event_id: ev.id,
          user_id: user.id,
          holder_name: displayName,
          ticket_code: ticketCode,
        })
        .select()
        .single()

      if (!error && data) {
        createdTicket = data
      }
    }

    setTickets((prev) => [createdTicket, ...prev])
    setPrintingTicketId(createdTicket.id)
    setExpandedTicketId(createdTicket.id)
    setSelectedEvent(null)
    setActiveTab('passes')

    setTimeout(() => {
      setPrintingTicketId(null)
    }, 3000)
  }

  const handleLocalCheckIn = (ticketCode) => {
    const upper = ticketCode.toUpperCase()
    setTickets((prev) =>
      prev.map((t) =>
        t.ticket_code.toUpperCase() === upper
          ? { ...t, checked_in: true, checked_in_at: new Date().toISOString() }
          : t
      )
    )
  }

  const handleSimulateTear = async (ticket) => {
    if (ticket.checked_in) return
    if (supabase && !String(ticket.id).startsWith('local-') && !String(ticket.id).startsWith('demo-')) {
      await supabase
        .from('tickets')
        .update({ checked_in: true, checked_in_at: new Date().toISOString() })
        .eq('id', ticket.id)
    }
    handleLocalCheckIn(ticket.ticket_code)
  }

  const handleCoverChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setCoverFile(file)
    setCoverPreview(URL.createObjectURL(file))
  }

  const handleGalleryChange = (e) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return
    setGalleryFiles(files)
    setGalleryPreviews(files.map((f) => URL.createObjectURL(f)))
  }

  const uploadToBucket = async (file, folder) => {
    if (!supabase || !file) return null
    const ext = file.name.split('.').pop() || 'jpg'
    const path = `${user?.id || 'anon'}/${folder}-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 7)}.${ext}`

    const { error } = await supabase.storage.from('event-images').upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    })

    if (error) return null
    const { data } = supabase.storage.from('event-images').getPublicUrl(path)
    return data?.publicUrl || null
  }

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const localPreview = URL.createObjectURL(file)
    setAvatarUrl(localPreview)

    if (!supabase || !user?.id) return
    setAvatarUploading(true)
    try {
      const ext = file.name.split('.').pop() || 'jpg'
      const path = `${user.id}/avatar-${Date.now()}.${ext}`
      let publicUrl = null

      const { error: avErr } = await supabase.storage.from('avatars').upload(path, file, {
        cacheControl: '3600',
        upsert: true,
      })

      if (!avErr) {
        const { data } = supabase.storage.from('avatars').getPublicUrl(path)
        publicUrl = data?.publicUrl || null
      } else {
        const fallback = await uploadToBucket(file, 'avatar')
        if (fallback) publicUrl = fallback
      }

      if (publicUrl) {
        setAvatarUrl(publicUrl)
        await supabase.auth.updateUser({ data: { avatar_url: publicUrl } })
      }
    } finally {
      setAvatarUploading(false)
    }
  }

  const handleCreateEvent = async (e) => {
    e.preventDefault()
    if (!newTitle.trim() || !newVenue.trim()) return

    setHostBusy(true)
    setHostMessage('')

    try {
      let coverUrl = coverPreview || DEFAULT_COVER_IMAGE
      let galleryUrls = galleryPreviews

      const dayMatch = newDate.match(/\d+/)
      const dayNum = dayMatch ? dayMatch[0].padStart(2, '0') : '24'

      const eventPayload = {
        title: newTitle.trim(),
        description:
          newDescription.trim() || `Free ${newCategory.toLowerCase()} hosted in ${city}.`,
        long_description: newLongDescription.trim(),
        youtube_url: newYoutubeUrl.trim() || null,
        category: newCategory,
        city,
        venue: newVenue.trim(),
        event_date: newDate.trim(),
        event_time: newTime.trim(),
        day_num: dayNum,
        day_label: 'Sat',
        cover_image_url: coverUrl,
        gallery_urls: galleryUrls,
      }

      if (supabase && user?.id) {
        if (coverFile) {
          const uploadedCover = await uploadToBucket(coverFile, 'cover')
          if (uploadedCover) eventPayload.cover_image_url = uploadedCover
        }

        if (galleryFiles.length > 0) {
          const uploadedGallery = await Promise.all(
            galleryFiles.map((file, i) => uploadToBucket(file, `gallery-${i}`))
          )
          const validUrls = uploadedGallery.filter(Boolean)
          if (validUrls.length > 0) eventPayload.gallery_urls = validUrls
        }

        const { data: inserted, error } = await supabase
          .from('events')
          .insert({
            host_id: user.id,
            ...eventPayload,
          })
          .select()
          .single()

        if (!error && inserted) {
          setDbEvents((prev) => [inserted, ...prev])
        } else {
          setDbEvents((prev) => [{ id: `local-ev-${Date.now()}`, ...eventPayload }, ...prev])
        }
      } else {
        setDbEvents((prev) => [{ id: `local-ev-${Date.now()}`, ...eventPayload }, ...prev])
      }

      setNewTitle('')
      setNewVenue('')
      setNewDescription('')
      setNewLongDescription('')
      setNewYoutubeUrl('')
      setCoverFile(null)
      setCoverPreview('')
      setGalleryFiles([])
      setGalleryPreviews([])
      setHostMessage(`Event published in ${city}!`)
      setTimeout(() => {
        setHostMessage('')
        setActiveTab('explore')
      }, 1000)
    } finally {
      setHostBusy(false)
    }
  }

  const handleTabChange = (nextTab) => {
    if (nextTab === activeTab) return
    setDockGliding(true)
    setActiveTab(nextTab)
    setTimeout(() => setDockGliding(false), 360)
  }

  const navItems = [
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'passes', label: 'Tickets', icon: Ticket, badge: tickets.length },
    { id: 'host', label: 'Host', icon: PlusCircle },
    { id: 'profile', label: 'Profile', icon: User },
  ]
  const activeTabIndex = Math.max(
    0,
    navItems.findIndex((item) => item.id === activeTab)
  )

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
        >
          <MapPin size={14} color="#0972ea" />
          <span>{city}</span>
          <ChevronDown size={14} style={{ marginLeft: 'auto' }} />
        </button>

        <nav className="sidebar-nav">
          {navItems.map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              type="button"
              className={`sidebar-item ${activeTab === id ? 'is-active' : ''}`}
              onClick={() => handleTabChange(id)}
            >
              <Icon size={18} />
              <span>{label}</span>
              {badge > 0 && <span className="sidebar-badge">{badge}</span>}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="sidebar-scanner-btn"
          onClick={() => setScannerOpen(true)}
        >
          <ScanLine size={16} />
          <span>Host QR Scanner</span>
        </button>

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
        {/* EXPLORE TAB — Styled after reference left phone */}
        {activeTab === 'explore' && (
          <div className="ios26-tab-view" key="explore">
            <div className="mobile-location-bar">
              <button
                type="button"
                className="location-pill"
                onClick={() => setCitySheetOpen(true)}
              >
                <MapPin size={16} color="#0f172a" />
                <span>{city}</span>
                <ChevronDown size={16} color="#64748b" style={{ marginLeft: 'auto' }} />
              </button>
            </div>

            <div className="filter-strip">
              <button
                type="button"
                className={`icon-circle-btn ${showSearch ? 'is-active' : ''}`}
                onClick={() => setShowSearch((s) => !s)}
                aria-label="Search events"
              >
                <Search size={17} />
              </button>
              <button
                type="button"
                className={`icon-circle-btn ${onlyStarred ? 'is-active' : ''}`}
                onClick={() => setOnlyStarred((s) => !s)}
                aria-label="Saved events"
              >
                <Star size={17} fill={onlyStarred ? 'currentColor' : 'none'} />
              </button>

              <div className="category-scroll">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`cat-pill ${category === cat ? 'is-active' : ''}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {showSearch && (
              <div className="search-bar ios26-step--forward" style={{ marginBottom: 16 }}>
                <Search size={16} color="#64748b" />
                <input
                  type="search"
                  autoFocus
                  placeholder={`Search concerts, exhibitions in ${city}...`}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            )}

            <div className="explore-split">
              {/* Left Vertical Date Rail matching reference */}
              <div className="date-rail" aria-label="Filter by date">
                <span className="date-rail__month">Dec/Jan</span>
                {DATE_RAIL.map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    className={`date-pill ${selectedDay === d.key ? 'is-active' : ''}`}
                    onClick={() => setSelectedDay(d.key)}
                  >
                    <strong>{d.num}</strong>
                    <span>{d.label}</span>
                  </button>
                ))}
              </div>

              {/* Right Cover-Image Event Cards */}
              <div className="poster-feed">
                {filteredEvents.length === 0 ? (
                  <div className="empty-state">
                    <Compass size={26} color="#60a5fa" />
                    <p style={{ margin: '10px 0 14px' }}>
                      No events in {city} yet. Be the first to host one.
                    </p>
                    <button
                      type="button"
                      className="cat-pill is-active"
                      onClick={() => setActiveTab('host')}
                    >
                      Host a Free Event
                    </button>
                  </div>
                ) : (
                  filteredEvents.map((ev) => {
                    const isStarred = starredIds.includes(ev.id)
                    return (
                      <article
                        key={ev.id}
                        className="poster-card"
                        onClick={() => setSelectedEvent(ev)}
                      >
                        <img
                          src={
                            ev.cover_image_url ||
                            'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80'
                          }
                          alt={ev.title}
                          className="poster-card__img"
                        />
                        <div className="poster-card__scrim" />

                        <div className="poster-card__top">
                          <span className="poster-badge">Free Entry</span>
                          <button
                            type="button"
                            className="poster-star"
                            onClick={(e) => toggleStar(e, ev.id)}
                            aria-label="Save event"
                          >
                            <Star
                              size={15}
                              fill={isStarred ? '#ffffff' : 'none'}
                              color="#ffffff"
                            />
                          </button>
                        </div>

                        <div className="poster-card__bottom">
                          <div>
                            <h3>{ev.title}</h3>
                            <p>{ev.venue}</p>
                          </div>
                          <span className="poster-time">
                            {ev.event_date?.split(',')[0]}, {ev.event_time}
                          </span>
                        </div>
                      </article>
                    )
                  })
                )}
              </div>
            </div>
          </div>
        )}

        {/* TICKETS TAB — Styled after reference right phone + Printing & Live Tear-off */}
        {activeTab === 'passes' && (
          <div className="ios26-tab-view" key="passes">
            <div className="tickets-topbar">
              <button
                type="button"
                className="icon-circle-btn"
                onClick={() => setActiveTab('explore')}
                aria-label="Back to explore"
              >
                <ArrowLeft size={17} />
              </button>
              <h2>Tickets</h2>
              <div className="user-avatar" style={{ width: 32, height: 32, fontSize: '0.8rem' }}>
                {displayName.charAt(0).toUpperCase()}
              </div>
            </div>

            {tickets.length === 0 ? (
              <div className="empty-state">
                <Ticket size={28} color="#60a5fa" />
                <p>No tickets yet. Book a free event in {city} to print your pass.</p>
              </div>
            ) : (
              <div className="squircle-ticket-grid">
                {tickets.map((tk) => {
                  const ev = allEvents.find((e) => e.id === tk.event_id)
                  return (
                    <button
                      key={tk.id}
                      type="button"
                      className="ticket-squircle"
                      onClick={() => setExpandedTicketId(tk.id)}
                    >
                      <img
                        src={ev?.cover_image_url || DEFAULT_COVER_IMAGE}
                        alt={ev?.title || 'Event pass'}
                        className="ticket-squircle__img"
                      />
                      <div className="ticket-squircle__scrim" />
                      <div className="ticket-squircle__top">
                        <span
                          className={`squircle-status ${tk.checked_in ? 'is-torn' : ''}`}
                        >
                          {tk.checked_in ? 'Checked In' : 'Active'}
                        </span>
                        <QrCode size={16} color="#ffffff" />
                      </div>
                      <div className="ticket-squircle__bottom">
                        <strong>{ev?.title || 'Porte Pass'}</strong>
                        <span>{tk.ticket_code}</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* HOST TAB — Cover + Gallery Image Uploads & Gate QR Scanner */}
        {activeTab === 'host' && (
          <div className="ios26-tab-view" key="host">
            <div className="tickets-topbar" style={{ justifyContent: 'space-between' }}>
              <h2 style={{ margin: 0 }}>Host Event</h2>
              <button
                type="button"
                className="cat-pill is-active"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                onClick={() => setScannerOpen(true)}
              >
                <QrCode size={15} />
                <span>Scan QR</span>
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="host-form-card">
              <label className="upload-dropzone">
                <input type="file" accept="image/*" onChange={handleCoverChange} hidden />
                {coverPreview ? (
                  <img src={coverPreview} alt="Cover preview" className="upload-preview-cover" />
                ) : (
                  <div className="upload-placeholder">
                    <ImagePlus size={22} color="#0972ea" />
                    <span>Add Cover Image</span>
                  </div>
                )}
              </label>

              <label className="upload-gallery-btn">
                <input type="file" accept="image/*" multiple onChange={handleGalleryChange} hidden />
                <Upload size={15} />
                <span>
                  {galleryFiles.length > 0
                    ? `${galleryFiles.length} extra image(s) selected`
                    : 'Add Gallery Images (optional)'}
                </span>
              </label>

              {galleryPreviews.length > 0 && (
                <div className="gallery-strip">
                  {galleryPreviews.map((src, i) => (
                    <img key={i} src={src} alt={`Gallery ${i + 1}`} />
                  ))}
                </div>
              )}

              <label className="auth-field">
                <span>Event Title</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rooftop Acoustic Night"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
              </label>

              <div className="host-row">
                <label className="auth-field" style={{ flex: 1 }}>
                  <span>Category</span>
                  <select value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>
                    {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="auth-field" style={{ flex: 1 }}>
                  <span>Time</span>
                  <input
                    type="text"
                    required
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                  />
                </label>
              </div>

              <label className="auth-field">
                <span>Venue</span>
                <input
                  type="text"
                  required
                  placeholder={`e.g. Indiranagar Social, ${city}`}
                  value={newVenue}
                  onChange={(e) => setNewVenue(e.target.value)}
                />
              </label>

              <label className="auth-field">
                <span>Date</span>
                <input
                  type="text"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                />
              </label>

              <label className="auth-field">
                <span>Short Summary</span>
                <input
                  type="text"
                  placeholder="One-line highlight for the event card..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                />
              </label>

              <label className="auth-field">
                <span>Long Description</span>
                <textarea
                  rows={4}
                  placeholder="Lineup, schedule, entry rules, and what attendees should know..."
                  value={newLongDescription}
                  onChange={(e) => setNewLongDescription(e.target.value)}
                />
              </label>

              <label className="auth-field">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Video size={14} color="#0972ea" />
                  YouTube Video URL (optional)
                </span>
                <input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={newYoutubeUrl}
                  onChange={(e) => setNewYoutubeUrl(e.target.value)}
                />
              </label>

              {hostMessage && <div className="auth-alert auth-alert--success">{hostMessage}</div>}

              <button type="submit" className="auth-submit" disabled={hostBusy}>
                <PlusCircle size={16} />
                <span>{hostBusy ? 'Publishing...' : `Publish Free Event in ${city}`}</span>
              </button>
            </form>
          </div>
        )}

        {/* PROFILE TAB — Collectible Member Card + PFP Upload */}
        {activeTab === 'profile' && (
          <div className="ios26-tab-view" key="profile">
            <div className="profile-showcase">
              <div className="collectible-card">
                <div className="collectible-art">
                  <div className="collectible-top-notch">
                    <span>Porte Pass</span>
                  </div>

                  {avatarUrl ? (
                    <img src={avatarUrl} alt={displayName} className="collectible-pfp" />
                  ) : (
                    <div className="collectible-pfp collectible-pfp--placeholder">
                      {displayName.charAt(0).toUpperCase()}
                    </div>
                  )}

                  <label className="collectible-upload-btn" title="Upload profile photo">
                    <input type="file" accept="image/*" onChange={handleAvatarChange} hidden />
                    <Camera size={15} />
                    <span>{avatarUploading ? 'Saving...' : 'PFP'}</span>
                  </label>

                  <div className="collectible-bottom-notch">
                    <MapPin size={12} />
                    <span>{city}</span>
                  </div>
                </div>

                <div className="collectible-body">
                  <h3>{displayName}</h3>
                  <div className="collectible-sub">
                    <span className="collectible-mini-dot">P</span>
                    <span>{user?.email || 'PORTE MEMBER'}</span>
                  </div>

                  <div className="collectible-stats">
                    <div>
                      <small>Active Passes</small>
                      <strong>{tickets.length}</strong>
                    </div>
                    <div>
                      <small>Hosted Events</small>
                      <strong>{dbEvents.filter((e) => e.host_id === user?.id).length}</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="profile-actions-row">
                <button
                  type="button"
                  className="auth-magic"
                  onClick={() => setScannerOpen(true)}
                >
                  <ScanLine size={16} />
                  <span>Open Host QR Scanner</span>
                </button>
                <button
                  type="button"
                  className="auth-submit"
                  onClick={onSignOut}
                  style={{ background: '#0f172a' }}
                >
                  <LogOut size={16} />
                  <span>Log out</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile iOS 26 Liquid Glass Bottom Dock with Lifting & Settling Pill */}
      <nav className="ios26-dock" aria-label="Mobile navigation">
        <span
          className={`ios26-dock__pill ${dockGliding ? 'is-gliding' : ''}`}
          style={{
            transform: `translateX(${activeTabIndex * 100}%)`,
          }}
          aria-hidden="true"
        />
        {navItems.map(({ id, label, icon: Icon, badge }) => (
          <button
            key={id}
            type="button"
            className={`ios26-dock__item ${activeTab === id ? 'is-active' : ''}`}
            onClick={() => handleTabChange(id)}
          >
            <span className="ios26-dock__icon">
              <Icon size={20} />
              {badge > 0 && <span className="dock-badge">{badge}</span>}
            </span>
            <span className="ios26-dock__label">{label}</span>
          </button>
        ))}
      </nav>

      {/* iOS 26 Bottom Sheet: Event Detail + Book Free Ticket */}
      {selectedEvent && (
        <div
          className="auth-backdrop ios26-sheet-backdrop"
          onClick={() => setSelectedEvent(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="auth-modal ios26-popup-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="ios26-grabber" aria-hidden="true" />
            <button
              type="button"
              className="auth-close"
              onClick={() => setSelectedEvent(null)}
              aria-label="Close event details"
            >
              <X size={18} />
            </button>

            <img
              src={selectedEvent.cover_image_url || DEFAULT_COVER_IMAGE}
              alt={selectedEvent.title}
              className="sheet-cover"
            />

            {selectedEvent.gallery_urls?.length > 0 && (
              <div className="gallery-strip" style={{ marginBottom: 12 }}>
                {selectedEvent.gallery_urls.map((src, idx) => (
                  <img key={idx} src={src} alt={`Event gallery ${idx + 1}`} />
                ))}
              </div>
            )}

            <span className="mini-pill mini-pill--light" style={{ display: 'inline-block', marginBottom: 8 }}>
              {selectedEvent.category} · Free Entry
            </span>
            <h3 style={{ margin: '0 0 6px', fontSize: '1.3rem' }}>{selectedEvent.title}</h3>
            <p style={{ margin: '0 0 12px', color: '#475569', fontSize: '0.88rem', lineHeight: 1.5 }}>
              {selectedEvent.description}
            </p>

            {selectedEvent.long_description && (
              <p className="sheet-long-desc">{selectedEvent.long_description}</p>
            )}

            {getYoutubeEmbedUrl(selectedEvent.youtube_url) && (
              <div className="sheet-yt-wrap">
                <iframe
                  src={getYoutubeEmbedUrl(selectedEvent.youtube_url)}
                  title={`${selectedEvent.title} video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}

            <div className="sheet-meta">
              <div>
                <Calendar size={15} color="#0972ea" />
                <span>
                  {selectedEvent.event_date} · {selectedEvent.event_time}
                </span>
              </div>
              <div>
                <MapPin size={15} color="#0972ea" />
                <span>{selectedEvent.venue}</span>
              </div>
            </div>

            <button
              type="button"
              className="auth-submit"
              onClick={() => handleBookTicket(selectedEvent)}
            >
              <Ticket size={17} />
              <span>
                {tickets.some((t) => t.event_id === selectedEvent.id)
                  ? 'Open Printed Ticket'
                  : 'Book Free Ticket'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* iOS 26 Bottom Sheet: City Switcher */}
      {citySheetOpen && (
        <div
          className="auth-backdrop ios26-sheet-backdrop"
          onClick={() => setCitySheetOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="auth-modal ios26-popup-sheet" onClick={(e) => e.stopPropagation()}>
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

      <HostScannerModal
        isOpen={scannerOpen}
        onClose={() => setScannerOpen(false)}
        localTickets={tickets}
        onLocalCheckIn={handleLocalCheckIn}
      />

      {/* Full-screen Expanded Ticket Modal (top-level so position:fixed is never clipped) */}
      {expandedTicketId && (() => {
        const activeTicket = tickets.find((t) => t.id === expandedTicketId)
        if (!activeTicket) return null
        const ev = allEvents.find((e) => e.id === activeTicket.event_id)
        return (
          <div
            className="ticket-fullscreen-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Full screen ticket"
          >
            <div className="ticket-fullscreen-bar">
              <button
                type="button"
                className="icon-circle-btn"
                onClick={() => setExpandedTicketId(null)}
                aria-label="Close full screen ticket"
              >
                <X size={18} />
              </button>
              <span>Your Pass</span>
              <div style={{ width: 38 }} />
            </div>

            <div className="ticket-fullscreen-body">
              <TicketCard
                ticket={activeTicket}
                event={ev}
                holderName={displayName}
                isPrinting={printingTicketId === activeTicket.id}
                onSimulateTear={handleSimulateTear}
              />
            </div>
          </div>
        )
      })()}
    </div>
  )
}
