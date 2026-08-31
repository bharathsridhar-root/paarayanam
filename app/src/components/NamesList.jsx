import { useMemo, useState } from 'react'
import { renderScript } from '../lib/transliterate.js'
import { useLanguage } from '../context/LanguageContext.jsx'

const PAGE_SIZE = 60

export default function NamesList({ names }) {
  const { script } = useLanguage()
  const [query, setQuery] = useState('')
  const [visible, setVisible] = useState(PAGE_SIZE)

  const filtered = useMemo(() => {
    if (!query.trim()) return names
    const q = query.toLowerCase()
    return names.filter((n) => n.n.toLowerCase().includes(q) || n.m.toLowerCase().includes(q))
  }, [names, query])

  const shown = filtered.slice(0, visible)

  return (
    <div>
      <input
        className="search-input names-search"
        type="search"
        placeholder={`Search all ${names.length} names…`}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          setVisible(PAGE_SIZE)
        }}
      />
      <div className="names-grid">
        {shown.map((n, i) => (
          <div className="name-card" key={i}>
            <span className="name-index">{i + 1}</span>
            <div>
              <p className={`name-term ${script}`}>{renderScript(n.n, script)}</p>
              <p className="name-meaning">{n.m}</p>
            </div>
          </div>
        ))}
      </div>
      {visible < filtered.length && (
        <button type="button" className="pill-btn secondary" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
          Show more ({filtered.length - visible} remaining)
        </button>
      )}
      {filtered.length === 0 && <div className="empty-state">No names match your search.</div>}
    </div>
  )
}
