import { Link, useNavigate, useParams } from 'react-router-dom'
import shlokas from '../data/shlokas.js'
import { useProgress } from '../hooks/useProgress.js'

export default function ShlokaDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const sorted = [...shlokas].sort((a, b) => a.order - b.order)
  const idx = sorted.findIndex((s) => s.id === id)
  const shloka = sorted[idx]
  const { chantedToday, toggleChanted } = useProgress(sorted.length)

  if (!shloka) {
    return (
      <div className="empty-state">
        Shloka not found. <Link to="/">Go back</Link>
      </div>
    )
  }

  const prev = sorted[idx - 1]
  const next = sorted[idx + 1]
  const done = !!chantedToday[shloka.id]

  return (
    <>
      <Link to="/" className="back-link">
        ← All shlokas
      </Link>

      <div className="detail-header">
        <div className="detail-title">
          <h1>{shloka.title}</h1>
          <p>{shloka.subtitle}</p>
        </div>
        <span className="tag">{shloka.category}</span>
      </div>

      <div className="detail-actions">
        <button type="button" className="pill-btn" onClick={() => navigate(`/chant/${shloka.id}`)}>
          🕉️ Chant This
        </button>
        <button type="button" className="pill-btn secondary" onClick={() => toggleChanted(shloka.id)}>
          {done ? '✅ Chanted today' : '⬜ Mark chanted today'}
        </button>
      </div>

      {shloka.transliteration && (
        <div className="card">
          <h2>Transliteration</h2>
          <div className="transliteration-block">{shloka.transliteration}</div>
        </div>
      )}

      {shloka.unavailableNote && (
        <div className="card">
          <h2>A note on this text</h2>
          <p className="unavailable-note">{shloka.unavailableNote}</p>
        </div>
      )}

      {shloka.meaning && (
        <div className="card">
          <h2>Meaning</h2>
          <p className="meaning-block">{shloka.meaning}</p>
        </div>
      )}

      {shloka.context && (
        <div className="card">
          <h2>Context &amp; Significance</h2>
          <p className="context-block">{shloka.context}</p>
        </div>
      )}

      <nav className="controls-row" style={{ justifyContent: 'space-between' }}>
        {prev ? (
          <Link to={`/shloka/${prev.id}`} className="pill-btn secondary">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/shloka/${next.id}`} className="pill-btn secondary">
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </>
  )
}
