import { Container } from '@/components/Container'
import { TextLink } from '@/components/TextLink'
import { profiles, site } from '@/data/site'

export function Footer() {
  return (
    <footer className="mt-24 bg-ballast">
      <Container className="flex flex-col gap-8 py-14 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Get in touch</h2>
          <p className="mt-2 max-w-md text-slate">
            {site.seeking
              ? 'Questions about a paper, an artifact or a PhD position are welcome.'
              : 'Questions about a paper, an artifact or a possible collaboration are welcome.'}
          </p>
          <TextLink href={`mailto:${site.email}`} className="mt-4 inline-block text-xl">
            {site.email}
          </TextLink>
        </div>
        <ul role="list" className="flex flex-wrap gap-x-8 gap-y-3 text-base">
          {profiles.map((profile) => (
            <li key={profile.href}>
              <TextLink href={profile.href} rel="me">
                {profile.label}
              </TextLink>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  )
}
