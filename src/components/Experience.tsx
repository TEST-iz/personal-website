import { jobs } from '../data/site'
import { Heading, Section } from './ui'

export default function Experience() {
  return (
    <Section id="experience">
      <Heading>Experience</Heading>
      <div className="mt-3 divide-y divide-line">
        {jobs.map((job) => (
          <article
            key={job.dates}
            className="grid gap-x-10 gap-y-2 py-8 last:pb-0 sm:grid-cols-[minmax(0,180px)_minmax(0,1fr)]"
          >
            <p className="text-mute">{job.dates}</p>
            <div className="max-w-[66ch]">
              <h3 className="font-display text-2xl leading-tight font-semibold">{job.title}</h3>
              <p className="mt-1 font-medium text-ice">{job.org}</p>
              {job.points.map((point) => (
                <p key={point} className="mt-2.5">
                  {point}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}