import { profile } from '../data/site'
import { Heading, LinkRow, Section, SlantButton, TextLink } from './ui'

export default function Contact() {
  return (
    <footer>
      <Section id="contact">
        <Heading>Get in touch</Heading>
        <p className="mt-3 mb-5 text-xl">
          <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
        </p>
        <LinkRow>
          <SlantButton href={profile.resume}>Resume</SlantButton>
          {profile.links.map((link) => (
            <TextLink key={link.label} href={link.href}>
              {link.label}
            </TextLink>
          ))}
          <TextLink href="#top">Back to top</TextLink>
        </LinkRow>
      </Section>
    </footer>
  )
}