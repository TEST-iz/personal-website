import { useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

type Theme = 'dark' | 'light'
const FADE_MS = 300
let fadeTimer: number | undefined

const currentTheme = (): Theme =>
  document.documentElement.classList.contains('light') ? 'light' : 'dark'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(currentTheme)
  const next: Theme = theme === 'dark' ? 'light' : 'dark'

  function toggle() {
    const root = document.documentElement
    if (!prefersReducedMotion()) {
      root.classList.add('theme-fade')
      window.clearTimeout(fadeTimer)
      fadeTimer = window.setTimeout(() => root.classList.remove('theme-fade'), FADE_MS)
    }
    root.classList.toggle('light', next === 'light')
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage blocked: the choice just won't be remembered.
    }
    setTheme(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="ml-auto flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-night text-ink hover:text-ice focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ice"
    >
      {theme === 'dark' ? (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      )}
    </button>
  )
}