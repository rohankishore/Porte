import { useMemo, useState } from 'react'
import { Check, MapPin, Search } from 'lucide-react'
import { INDIAN_CITIES } from '../data/indianCities'

export default function CitySearchSelect({ value, onSelect, placeholder = 'Search any city in India...' }) {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return INDIAN_CITIES
    return INDIAN_CITIES.filter((c) => c.toLowerCase().includes(q))
  }, [search])

  const trimmed = search.trim()
  const exactMatch = filtered.some((c) => c.toLowerCase() === trimmed.toLowerCase())

  return (
    <div className="city-dropdown">
      <div className="city-dropdown__search">
        <Search size={15} color="#64748b" />
        <input
          type="search"
          placeholder={placeholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="city-dropdown__list" role="listbox" aria-label="Cities in India">
        {filtered.map((c) => {
          const isSelected = value?.toLowerCase() === c.toLowerCase()
          return (
            <button
              key={c}
              type="button"
              role="option"
              aria-selected={isSelected}
              className={`city-dropdown__item ${isSelected ? 'is-selected' : ''}`}
              onClick={() => onSelect(c)}
            >
              <span className="city-dropdown__left">
                <MapPin size={14} />
                <span>{c}</span>
              </span>
              {isSelected && <Check size={15} />}
            </button>
          )
        })}

        {trimmed && !exactMatch && (
          <button
            type="button"
            className="city-dropdown__item city-dropdown__custom"
            onClick={() => onSelect(trimmed)}
          >
            <span className="city-dropdown__left">
              <MapPin size={14} />
              <span>Use &ldquo;{trimmed}&rdquo;</span>
            </span>
          </button>
        )}
      </div>
    </div>
  )
}
