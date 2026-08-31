import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import shlokas, { deities } from '../data/shlokas.js'
import { useProgress } from '../hooks/useProgress.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import { renderScript } from '../lib/transliterate.js'
import { sortShlokas, findShlokaIndex, getChantLines } from '../lib/shlokaUtils.js'
import ScriptSelector from '../components/ScriptSelector.jsx'

const FONT_STEPS = [1.1, 1.3, 1.6, 1.9, 2.3]

export default function Chant() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { script } = useLanguage()
  const sorted = useMemo(() => sortShlokas(shlokas), [])

  const [idx, setIdx] = useState(() => {
    const found = findShlokaIndex(sorted, id)
    return found >= 0 ? found : 0
  })

  // Keep the shloka in sync if the URL param changes from outside (e.g. a
  // fresh "Chant this" click while already in chant mode).
  useEffect(() => {
    if (!id) return
    const found = findShlokaIndex(sorted, id)
    if (found >= 0 && found !== idx) setIdx(found)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const [fontStep, setFontStep] = useState(2)
  const [autoScroll, setAutoScroll] = useState(false)
  const [speed, setSpeed] = useState(3) // 1 (slow) .. 6 (fast)
  const [activeLine, setActiveLine] = useState(0)
  const scrollRef = useRef(null)
  const lineRefs = useRef([])
  const timerRef = useRef(null)
  const { chantedToday, markChanted } = useProgress(shlokas.length)

  const shloka = sorted[idx]
  const chantLines = useMemo(() => (shloka ? getChantLines(shloka) : []), [shloka])

  useEffect(() => {
    if (shloka) navigate(`/chant/${shloka.id}`, { replace: true })
    setActiveLine(0)
    if (scrollRef.current) scrollRef.current.scrollTo({ top: 0 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx])

  // Auto-scroll + highlight: advances the active line on a timer whose
  // interval is driven by the speed control, and scrolls that line into
  // view smoothly, so highlighting and scrolling always move together.
  useEffect(() => {
    if (!autoScroll) {
      if (timerRef.current) clearInterval(timerRef.current)
      return
    }
    const msPerLine = 4200 - speed * 550 // speed 1 -> ~3650ms, speed 6 -> ~900ms
    timerRef.current = setInterval(() => {
      setActiveLine((prev) => {
        const next = prev + 1
        if (next >= chantLines.length) {
          clearInterval(timerRef.current)
          setAutoScroll(false)
          return prev
        }
        return next
      })
    }, msPerLine)
    return () => clearInterval(timerRef.current)
  }, [autoScroll, speed, chantLines.length])

  useEffect(() => {
    const el = lineRefs.current[activeLine]
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [activeLine])

  if (!shloka) {
    return (
      <div className="chant-screen">
        <div className="chant-topbar">
          <button type="button" className="icon-btn" onClick={() => navigate('/')}>
            ✕
          </button>
        </div>
        <div className="empty-state">No shlokas found.</div>
      </div>
    )
  }

  const done = !!chantedToday[shloka.id]
  const deity = deities[shloka.deity]

  function goNext() {
    markChanted(shloka.id)
    setAutoScroll(false)
    if (idx < sorted.length - 1) setIdx(idx + 1)
    else navigate('/')
  }

  function goPrev() {
    setAutoScroll(false)
    if (idx > 0) setIdx(idx - 1)
  }

  return (
    <div className="chant-screen">
      <div className="chant-topbar">
        <button type="button" className="icon-btn" aria-label="Exit chant mode" onClick={() => navigate('/')}>
          ✕
        </button>
        <div className="chant-title-bar">
          <span className="deity-icon">{deity?.icon}</span> {idx + 1} / {sorted.length} · {shloka.title}
        </div>
        <button
          type="button"
          className="icon-btn"
          aria-label="Mark chanted"
          onClick={() => markChanted(shloka.id)}
          title="Mark chanted"
        >
          {done ? '✅' : '⬜'}
        </button>
      </div>

      <div className="chant-scroll" ref={scrollRef}>
        <div className="chant-text" style={{ fontSize: `${FONT_STEPS[fontStep]}rem` }}>
          {chantLines.map((line, i) => (
            <p
              key={i}
              ref={(el) => (lineRefs.current[i] = el)}
              className={`chant-line ${script} ${i === activeLine ? 'chant-line-active' : ''}`}
              onClick={() => setActiveLine(i)}
            >
              {renderScript(line.sa, script)}
            </p>
          ))}
        </div>
      </div>

      <div className="chant-controls">
        <ScriptSelector compact />
        <button type="button" className="icon-btn" onClick={goPrev} disabled={idx === 0} aria-label="Previous shloka">
          ⬅
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={() => setFontStep((f) => Math.max(0, f - 1))}
          aria-label="Smaller text"
        >
          A−
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={() => setFontStep((f) => Math.min(FONT_STEPS.length - 1, f + 1))}
          aria-label="Larger text"
        >
          A+
        </button>
        <button
          type="button"
          className="icon-btn play-btn"
          style={autoScroll ? { background: 'var(--accent)', color: '#fff' } : undefined}
          onClick={() => setAutoScroll((s) => !s)}
          aria-label="Toggle auto-scroll and highlight"
          title="Play"
        >
          {autoScroll ? '⏸' : '▶'}
        </button>
        <div className="range-row">
          <span>Speed</span>
          <input type="range" min="1" max="6" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} />
        </div>
        <button type="button" className="pill-btn" onClick={goNext}>
          {idx < sorted.length - 1 ? 'Next →' : 'Finish'}
        </button>
      </div>
    </div>
  )
}
