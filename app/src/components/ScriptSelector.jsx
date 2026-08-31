import { SCRIPTS, useLanguage } from '../context/LanguageContext.jsx'

export default function ScriptSelector({ compact = false }) {
  const { script, setScript } = useLanguage()

  return (
    <div className="script-selector" role="tablist" aria-label="Chanting script">
      {SCRIPTS.map((s) => (
        <button
          key={s.key}
          type="button"
          className={`script-pill ${script === s.key ? 'active' : ''}`}
          onClick={() => setScript(s.key)}
          aria-pressed={script === s.key}
          title={s.label}
        >
          {compact ? s.short : s.label}
        </button>
      ))}
    </div>
  )
}
