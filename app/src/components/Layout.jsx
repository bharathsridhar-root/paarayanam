import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'

function getInitialTheme() {
  const saved = localStorage.getItem('paarayanam.theme')
  if (saved) return saved
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function Layout() {
  const [theme, setTheme] = useState(getInitialTheme)
  const location = useLocation()
  const isChant = location.pathname.startsWith('/chant')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('paarayanam.theme', theme)
  }, [theme])

  if (isChant) {
    return <Outlet />
  }

  return (
    <div className="layout">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="om">ॐ</span> Paaraayanam
        </Link>
        <div className="topbar-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label="Toggle theme"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
      <p className="footer-note">
        Transliteration sourced from the Paaraayanam PDFs in this repository. Meanings &amp; context are concise
        summaries, not literal translations.
      </p>
    </div>
  )
}
