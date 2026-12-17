import { featuredProject, inProgress, projects, type Project } from '../data/site'
import { Heading, LinkRow, Section, SlantButton, TextLink } from './ui'

function Tech({ items }: { items: string[] }) {
  return <p className="mt-3 mb-2.5 text-base text-mute">{items.join(', ')}</p>
}

function Featured({ project }: { project: Project }) {
  return (
    <article className="mt-10 mb-16 grid items-center gap-[clamp(28px,4vw,56px)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <img {...project.image} className="slant-image w-full" />
      <div>
        <h3 className="font-display text-4xl font-semibold">{project.name}</h3>
        {project.award && (
          <p className="mt-1.5 mb-3.5 text-[19px] leading-snug font-semibold text-ice">
            {project.award}
          </p>
        )}
        <p>{project.summary}</p>
        <ul className="my-4 list-disc space-y-1.5 pl-5 marker:text-ice">
          {project.highlights?.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <Tech items={project.tech} />
        <LinkRow>
          {project.demo && <SlantButton href={project.demo.href}>{project.demo.label}</SlantButton>}
          <TextLink href={project.code}>Code</TextLink>
        </LinkRow>
      </div>
    </article>
  )
}

function Card({ project }: { project: Project }) {
  return (
    <article>
      <img {...project.image} loading="lazy" className="slant-image mb-5.5 w-full" />
      <h3 className="mb-2 font-display text-2xl font-semibold">{project.name}</h3>
      <p>{project.summary}</p>
      <Tech items={project.tech} />
      <LinkRow>
        {project.demo && <TextLink href={project.demo.href}>{project.demo.label}</TextLink>}
        <TextLink href={project.code}>Code</TextLink>
      </LinkRow>
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" className="bg-panel">
      <Heading>Projects</Heading>
      <Featured project={featuredProject} />
      <div className="grid gap-x-[clamp(28px,4vw,56px)] gap-y-12 md:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.name} project={project} />
        ))}
      </div>
      <div className="mt-15 border-t border-line pt-7">
        <h3 className="mb-1.5 font-display text-xl font-semibold">In progress: {inProgress.name}</h3>
        <p className="text-mute">{inProgress.summary}</p>
      </div>
    </Section>
  )
}