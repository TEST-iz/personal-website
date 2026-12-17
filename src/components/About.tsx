import { about, skills } from '../data/site'
import { Heading, Section } from './ui'

export default function About() {
  return (
    <Section
      id="about"
      className="bg-cobalt py-32.5! text-white [clip-path:polygon(0_0,100%_56px,100%_100%,0_calc(100%-56px))]"
    >
      <div className="grid gap-x-[clamp(28px,5vw,72px)] gap-y-10 md:grid-cols-2">
        <div>
          <Heading>About</Heading>
          {about.map((paragraph) => (
            <p key={paragraph} className="mt-4">
              {paragraph}
            </p>
          ))}
        </div>
        <div>
          <Heading>Skills</Heading>
          <dl className="mt-4 space-y-4">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <dt className="text-[19px] font-semibold">{group}</dt>
                <dd>{items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}