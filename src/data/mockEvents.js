export const DATE_RAIL = [
  { key: 'all', num: 'All', label: 'Dates' },
  { key: '27', num: '27', label: 'Sat' },
  { key: '08', num: '08', label: 'Thu' },
  { key: '11', num: '11', label: 'Sun' },
  { key: '16', num: '16', label: 'Fri' },
  { key: '24', num: '24', label: 'Sat' },
]

export const CATEGORIES = ['All', 'Concerts', 'Exhibitions', 'Festivals', 'Meetups', 'Workshops']

export const CITY_OPTIONS = ['Bengaluru', 'Mumbai', 'Delhi', 'London', 'New York', 'San Francisco']

export const SEED_EVENTS = [
  {
    id: 'seed-1',
    title: 'Midnight Echoes Live',
    category: 'Concerts',
    venue: 'Riverside Amphitheatre',
    event_date: '27 Dec, 2026',
    event_time: '7:30 PM',
    day_num: '27',
    day_label: 'Sat',
    capacity: 400,
    cover_image_url:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80',
    gallery_urls: [
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
    ],
    description:
      'An open-air indie and electronic night with three live acts, spatial lighting, and free QR entry.',
  },
  {
    id: 'seed-2',
    title: 'Light & Form Exhibition',
    category: 'Exhibitions',
    venue: 'Modern Arts Pavilion',
    event_date: '08 Jan, 2027',
    event_time: '6:00 PM',
    day_num: '08',
    day_label: 'Thu',
    capacity: 180,
    cover_image_url:
      'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=900&q=80',
    gallery_urls: [
      'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=600&q=80',
    ],
    description:
      'Interactive projection art and generative sculptures curated by independent studio artists.',
  },
  {
    id: 'seed-3',
    title: 'Winter Design & Music Fest',
    category: 'Festivals',
    venue: 'North Quad Grounds',
    event_date: '16 Jan, 2027',
    event_time: '4:00 PM',
    day_num: '16',
    day_label: 'Fri',
    capacity: 500,
    cover_image_url:
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=900&q=80',
    gallery_urls: [
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80',
    ],
    description:
      'Live acoustic sets, indie zine stalls, and outdoor food pop-ups. Free community registration.',
  },
  {
    id: 'seed-4',
    title: 'Open Source Builders Night',
    category: 'Meetups',
    venue: 'Civic Innovation Hub',
    event_date: '11 Jan, 2027',
    event_time: '6:30 PM',
    day_num: '11',
    day_label: 'Sun',
    capacity: 120,
    cover_image_url:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
    gallery_urls: [],
    description:
      'Lightning demos, open-source tooling discussions, and casual networking with builders.',
  },
]

export function generateTicketCode() {
  const num = Math.floor(100000 + Math.random() * 900000)
  return `PRT-${num}`
}
