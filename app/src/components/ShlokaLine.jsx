import { useState } from 'react'
import { renderScript } from '../lib/transliterate.js'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function ShlokaLine({ line, index, active, onSelectWord }) {
  const { script } = useLanguage()
  const [open, setOpen] = useState(false)
  const text = renderScript(line.sa, script)
  const hasWords = line.words && line.words.length > 0

  return (
    <div className={`line-row ${active ? 'active-line' : ''}`} data-line-index={index}>
      <div className="line-main">
        <p className={`line-text ${script}`}>{text}</p>
        {line.meaning && <p className="line-meaning">{line.meaning}</p>}
        {hasWords && (
          <button type="button" className="word-toggle" onClick={() => setOpen((o) => !o)}>
            {open ? 'Hide word meanings ▲' : 'Word by word meanings ▼'}
          </button>
        )}
      </div>
      {hasWords && open && (
        <div className="word-column">
          {line.words.map((w, i) => (
            <button
              type="button"
              key={i}
              className="word-chip"
              onClick={() => onSelectWord?.(w)}
              title={w.m}
            >
              <span className="word-chip-term">{w.w}</span>
              <span className="word-chip-meaning">{w.m}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
