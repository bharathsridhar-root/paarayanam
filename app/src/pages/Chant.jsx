import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import shlokas from '../data/shlokas.js'
import { useProgress } from '../hooks/useProgress.js'

const FONT_STEPS = [1.1, 1.3, 1.6, 1.9, 2.3]

export default function Chant() {
  const { id } = useParams()
  const navigate = useNavigate()
  const sorted = useMemo(
    () => [...shlokas].filter((s) => s.transliteration).sort((a, b) => a.order - b.order),
    [],
  )
  const [idx, setIdx] = useState(() => {
    const found = sorted.findIndex((s) => s.id === id)
    return found >= 0 ? found : 0
  })
  const [fontStep, setFontStep] = useState(2)
  const [autoScroll, setAutoScroll] = useState(false)
  const [speed, setSpeed] = useState(2) // px per tick
  const scrollRef = useRef(null)
  const rafRef = useRef(null)
  const { chantedToday, markChanted } = useProgress(shlokas.length)

  const shloka = sorted[idx]

  useEffect(() => {
    if (shloka) navigate(`/chant/${shloka.id}`, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx])

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTo({ top: 0 })
  }, [idx])

  useEffect(() => {
    if (!autoScroll) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      return
    }
    const el = scrollRef.current
    let last = performance.now()
    function tick(now) {
      const dt = now - last
      last = now
      if (el) {
        el.scrollTop += (speed * dt) / 16
        if (el.scrollTop + el.clientHeight >= el.scrollHeight - 4) {
          setAutoScroll(false)
          return
        }
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [autoScroll, speed, idx])

  if (!shloka) {
    return (
      <div className="chant-screen">
        <div className="chant-topbar">
          <button type="button" className="icon-btn" onClick={() => navigate('/')}>
            ✕
          </button>
        </div>
        <div className="empty-state">No chantable shlokas found.</div>
      </div>
    )
  }

  const done = !!chantedToday[shloka.id]

  function goNext() {
    markChanted(shloka.id)
    if (idx < sorted.length - 1) setIdx(idx + 1)
    else navigate('/')
  }

  function goPrev() {
    if (idx > 0) setIdx(idx - 1)
  }

  return (
    <div className="chant-screen">
      <div className="chant-topbar">
        <button type="button" className="icon-btn" aria-label="Exit chant mode" onClick={() => navigate('/')}>
          ✕
        </button>
        <div className="chant-title-bar">
          {idx + 1} / {sorted.length} · {shloka.title}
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
          {shloka.transliteration}
        </div>
      </div>

      <div className="chant-controls">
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
          className={`icon-btn ${autoScroll ? 'active' : ''}`}
          style={autoScroll ? { background: 'var(--accent)', color: '#fff' } : undefined}
          onClick={() => setAutoScroll((s) => !s)}
          aria-label="Toggle auto-scroll"
          title="Auto-scroll"
        >
          {autoScroll ? '⏸' : '▶'}
        </button>
        <div className="range-row">
          <span>Speed</span>
          <input
            type="range"
            min="1"
            max="6"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </div>
        <button type="button" className="pill-btn" onClick={goNext}>
          {idx < sorted.length - 1 ? 'Next →' : 'Finish'}
        </button>
      </div>
    </div>
  )
}
