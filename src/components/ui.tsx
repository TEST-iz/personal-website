import type { ReactNode } from 'react'

export function SlantButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="slant-button inline-flex min-h-11.5 items-center bg-ice px-6.5 font-semibold text-night hover:bg-white focus-visible:bg-white"
    >
      {children}
    </a>
  )
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex min-h-11 items-center font-medium text-ice underline underline-offset-4 hover:text-white"
    >
      {children}
    </a>
  )
}

export function LinkRow({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-x-6 gap-y-2">{children}</div>
}

export function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-[clamp(2rem,5vw,3rem)] leading-tight font-bold italic">
      {children}
    </h2>
  )
}

interface SectionProps {
  id: string
  className?: string
  children: ReactNode
}

export function Section({ id, className = '', children }: SectionProps) {
  return (
    <section id={id} className={`px-[max(5vw,20px)] py-[clamp(56px,8vw,104px)] ${className}`}>
      <div className="mx-auto max-w-290">{children}</div>
    </section>
  )
}