import { Link, useNavigate, useParams } from 'react-router-dom'
import shlokas, { deities } from '../data/shlokas.js'
import { useProgress } from '../hooks/useProgress.js'
import { sortShlokas, findShlokaIndex } from '../lib/shlokaUtils.js'
import ShlokaLine from '../components/ShlokaLine.jsx'
import NamesList from '../components/NamesList.jsx'

export default function ShlokaDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const sorted = sortShlokas(shlokas)
  const idx = findShlokaIndex(sorted, id)
  const shloka = sorted[idx]
  const { chantedToday, toggleChanted } = useProgress(sorted.length)

  if (!shloka) {
    return (
      <div className="empty-state">
        Shloka not found. <Link to="/">Go back to all shlokas</Link>
      </div>
    )
  }

  const prev = sorted[idx - 1]
  const next = sorted[idx + 1]
  const done = !!chantedToday[shloka.id]
  const deity = deities[shloka.deity]

  return (
    <>
      <Link to="/" className="back-link">
        ← All shlokas
      </Link>

      <div className="detail-header">
        <div className="detail-title">
          <h1>
            <span className="deity-icon" aria-hidden="true">
              {deity?.icon}
            </span>{' '}
            {shloka.title}
          </h1>
          <p>{shloka.subtitle}</p>
        </div>
        <span className="tag">{shloka.category}</span>
      </div>

      <div className="detail-actions">
        <button type="button" className="pill-btn" onClick={() => navigate(`/chant/${shloka.id}`)}>
          🕉️ Chant this
        </button>
        <button type="button" className="pill-btn secondary" onClick={() => toggleChanted(shloka.id)}>
          {done ? '✅ Chanted today' : '⬜ Mark chanted today'}
        </button>
      </div>

      {shloka.lines && (
        <div className="card">
          <h2>Verses</h2>
          <div className="lines-list">
            {shloka.lines.map((line, i) => (
              <ShlokaLine key={i} line={line} index={i} />
            ))}
          </div>
        </div>
      )}

      {shloka.names && (
        <div className="card">
          <h2>Names</h2>
          <NamesList names={shloka.names} />
        </div>
      )}

      {shloka.overallMeaning && (
        <div className="card">
          <h2>Overall meaning</h2>
          <p className="meaning-block">{shloka.overallMeaning}</p>
        </div>
      )}

      {shloka.context && (
        <div className="card">
          <h2>Spiritual and philosophical significance</h2>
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
