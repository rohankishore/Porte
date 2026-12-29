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

export const DEFAULT_COVER_IMAGE =
  'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80'

export function generateTicketCode() {
  const num = Math.floor(100000 + Math.random() * 900000)
  return `PRT-${num}`
}
