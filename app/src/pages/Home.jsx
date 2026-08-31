import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import shlokas, { categories, deities } from '../data/shlokas.js'
import { useProgress } from '../hooks/useProgress.js'
import { sortShlokas } from '../lib/shlokaUtils.js'
import Rangoli from '../components/Rangoli.jsx'

const USPS = [
  {
    icon: '🔤',
    title: 'Three scripts, one tap',
    text: 'Switch instantly between Sanskrit, Tamil and easy spoken English. No book gives you that.',
  },
  {
    icon: '📖',
    title: 'Meaning beside every word',
    text: 'Line by line and word by word meanings sit right next to the verse, not in a separate glossary.',
  },
  {
    icon: '🕯️',
    title: 'A calm chanting mode',
    text: 'Large, glowing text that scrolls and highlights itself at your pace, hands free while you chant.',
  },
  {
    icon: '🔥',
    title: 'Daily streaks, not dust',
    text: 'A printed book cannot remember whether you chanted today. This does, and quietly cheers you on.',
  },
  {
    icon: '🔎',
    title: 'Find any verse in seconds',
    text: 'Search across every shloka and all one thousand and eight names instantly, no flipping pages.',
  },
  {
    icon: '📱',
    title: 'Always in your pocket',
    text: 'Free, always up to date, and with you on any phone, no printing or carrying a heavy book required.',
  },
]

export default function Home() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const sorted = useMemo(() => sortShlokas(shlokas), [])
  const { chantedToday, toggleChanted, doneCount, percent, streak } = useProgress(sorted.length)

  const filtered = useMemo(() => {
    return sorted.filter((s) => {
      const matchesCategory = category === 'All' || s.category === category
      const matchesQuery =
        !query.trim() ||
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.subtitle?.toLowerCase().includes(query.toLowerCase())
      return matchesCategory && matchesQuery
    })
  }, [sorted, category, query])

  return (
    <>
      <section className="hero">
        <Rangoli className="hero-rangoli" size={72} />
        <h1>Shlokas for daily chanting</h1>
        <p>
          A guided journey through classical Sanskrit shlokas, in the traditional paarayanam order, with
          transliteration, word by word meaning and spiritual context to deepen your practice.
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
          🕉️ Chant mode
        </Link>
      </div>

      <div className="controls-row">
        <input
          className="search-input"
          type="search"
          placeholder="Search shlokas by name…"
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

      <section className="usp-section">
        <h2 className="usp-heading">Why chant here instead of a PDF or a printed book</h2>
        <div className="usp-grid">
          {USPS.map((u) => (
            <div className="usp-card" key={u.title}>
              <span className="usp-icon">{u.icon}</span>
              <h3>{u.title}</h3>
              <p>{u.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

function ShlokaRow({ shloka, done, onToggle }) {
  const deity = deities[shloka.deity]
  return (
    <div className="shloka-card">
      <div className="shloka-index" title={deity?.label}>
        {deity ? deity.icon : shloka.order}
      </div>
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
