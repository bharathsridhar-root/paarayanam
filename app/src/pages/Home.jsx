import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import shlokas, { categories } from '../data/shlokas.js'
import { useProgress } from '../hooks/useProgress.js'

export default function Home() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const sorted = useMemo(() => [...shlokas].sort((a, b) => a.order - b.order), [])
  const { chantedToday, toggleChanted, doneCount, percent, streak } = useProgress(sorted.length)

  const filtered = useMemo(() => {
    return sorted.filter((s) => {
      const matchesCategory = category === 'All' || s.category === category
      const matchesQuery =
        !query.trim() ||
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.subtitle?.toLowerCase().includes(query.toLowerCase()) ||
        s.transliteration?.toLowerCase().includes(query.toLowerCase())
      return matchesCategory && matchesQuery
    })
  }, [sorted, category, query])

  return (
    <>
      <section className="hero">
        <h1>Shlokas for Daily Chanting</h1>
        <p>
          A guided journey through classical Sanskrit shlokas — in the traditional paarayanam order — with
          transliteration, meaning and context to deepen your practice.
        </p>
      </section>

      <div className="progress-strip">
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.85rem' }}>
            <span>
              Today: {doneCount}/{sorted.length} chanted
            </span>
            <span>{streak > 0 ? `🔥 ${streak} day streak` : 'Start your streak today'}</span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
          </div>
        </div>
        <Link to="/chant" className="pill-btn">
          🕉️ Chant Mode
        </Link>
      </div>

      <div className="controls-row">
        <input
          className="search-input"
          type="search"
          placeholder="Search shlokas by name or text…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="controls-row" role="tablist" aria-label="Filter by category">
        {['All', ...categories].map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="shloka-list">
        {filtered.length === 0 && <div className="empty-state">No shlokas match your search.</div>}
        {filtered.map((s) => (
          <ShlokaRow key={s.id} shloka={s} done={!!chantedToday[s.id]} onToggle={() => toggleChanted(s.id)} />
        ))}
      </div>
    </>
  )
}

function ShlokaRow({ shloka, done, onToggle }) {
  return (
    <div className="shloka-card">
      <div className="shloka-index">{shloka.order}</div>
      <Link to={`/shloka/${shloka.id}`} className="shloka-card-body">
        <h3>{shloka.title}</h3>
        <p>{shloka.subtitle}</p>
      </Link>
      <span className="tag">{shloka.category}</span>
      <button
        type="button"
        className={`check-btn ${done ? 'done' : ''}`}
        aria-label={done ? 'Mark as not chanted' : 'Mark as chanted today'}
        onClick={(e) => {
          e.preventDefault()
          onToggle()
        }}
        title="Mark chanted today"
      >
        {done ? '✅' : '⬜'}
      </button>
    </div>
  )
}
