import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/** Reveals `text` one character at a time, or all at once if the visitor prefers reduced motion. */
export function useTypedText(text: string, msPerChar = 32) {
  const [count, setCount] = useState(() => (prefersReducedMotion() ? text.length : 0))
  const done = count >= text.length

  useEffect(() => {
    if (done) return
    const id = setTimeout(() => setCount((c) => c + 1), msPerChar)
    return () => clearTimeout(id)
  }, [count, done, msPerChar])

  return { typed: text.slice(0, count), rest: text.slice(count), done }
}