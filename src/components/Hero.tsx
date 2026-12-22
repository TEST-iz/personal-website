import { profile } from '../data/site'
import { useTypedText } from '../hooks/useTypedText'
import Pong from './Pong'
import { LinkRow, SlantButton, TextLink } from './ui'
import ThemeToggle from './ThemeToggle'

const sections = ['Projects', 'Experience', 'About', 'Contact']

/** The layered blue shapes: down the right side on wide screens, along the bottom on small ones. */
function Shards() {
  const small = 'absolute inset-x-0 bottom-0 [clip-path:polygon(0_24%,100%_0,100%_100%,0_100%)]'
  const wide =
    'min-[821px]:left-auto min-[821px]:h-full min-[821px]:[clip-path:polygon(34%_0,100%_0,100%_100%,0_100%)]'
  return (
    <div aria-hidden="true">
      <div className={`${small} ${wide} h-92 bg-navy min-[821px]:w-[60%]`} />
      <div className="absolute inset-y-0 right-0 hidden w-[63%] bg-ice [clip-path:polygon(36%_0,37%_0,2%_100%,0_100%)] min-[821px]:block" />
      <div className={`${small} ${wide} h-82 bg-cobalt min-[821px]:w-[54%]`} />
    </div>
  )
}

function Tagline() {
  const { typed, rest, done } = useTypedText(profile.tagline)
  return (
    <p className="mt-6.5 mb-2 max-w-[23em] text-[clamp(19px,2.2vw,23px)] leading-snug">
      <span className="sr-only">{profile.tagline}</span>
      <span aria-hidden="true">
        {typed}
        {!done && (
          <span className="-mr-[0.5em] inline-block h-[1em] w-[0.5em] animate-blink bg-ice align-[-0.14em]" />
        )}
        {/* Invisible, but holds the space so nothing shifts while typing. */}
        <span className="invisible">{rest}</span>
      </span>
    </p>
  )
}

export default function Hero() {
  return (
    <header
      id="top"
      className="relative flex flex-col overflow-hidden px-[max(5vw,20px)] pb-14 min-[821px]:min-h-[min(780px,100svh)]"
    >
      <Shards />
      <nav aria-label="Sections" className="relative flex gap-x-5 py-5 sm:gap-x-7">
        {sections.map((name) => (
          <a
            key={name}
            href={`#${name.toLowerCase()}`}
            className="flex min-h-11 items-center font-medium hover:text-ice"
          >
            {name}
          </a>
        ))}
        <ThemeToggle />
      </nav>
      <div className="relative m-auto grid w-full max-w-310 flex-1 content-center items-center gap-10 min-[821px]:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)]">
        <div>
          <h1 className="font-display text-[clamp(60px,10vw,128px)] leading-[0.88] font-bold italic">
            {profile.firstName}
            <br />
            {profile.lastName}
          </h1>
          <Tagline />
          <p className="mb-7 max-w-[26em] text-mute">{profile.intro}</p>
          <LinkRow>
            <SlantButton href={profile.resume}>Resume</SlantButton>
            {profile.links.map((link) => (
              <TextLink key={link.label} href={link.href}>
                {link.label}
              </TextLink>
            ))}
          </LinkRow>
        </div>
        <Pong />
      </div>
    </header>
  )
}