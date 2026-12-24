import type { Metadata } from 'next'
import Link from 'next/link'

import { EntryList } from '@/components/EntryList'
import { PageTitle } from '@/components/PageTitle'
import { TextLink } from '@/components/TextLink'
import { education, experience, skills } from '@/data/cv'
import { papers } from '@/data/papers'
import { site } from '@/data/site'

export const metadata: Metadata = {
  title: 'CV',
  description: 'Research, education, experience and technical skills of Sajjad Khan.',
  alternates: { canonical: '/cv/' },
}

const section = 'grid gap-x-10 gap-y-6 border-t border-line py-10 grid-cols-1 lg:grid-cols-[13rem_minmax(0,1fr)]'

export default function CvPage() {
  return (
    <>
      <PageTitle title="Curriculum vitae">
        <p>
          A short version for reading here.{' '}
          <TextLink href={site.cv}>Download the full CV (PDF)</TextLink>
        </p>
        {site.seeking && <p className="mt-3 font-bold text-ink">{site.seeking}</p>}
      </PageTitle>
      <section className={section}>
        <h2 className="text-2xl font-bold tracking-tight">Papers</h2>
        <ul role="list" className="max-w-3xl space-y-4">
          {papers.map((paper) => (
            <li key={paper.slug}>
              <Link
                href={`/publications/${paper.slug}/`}
                className="font-bold decoration-go decoration-2 underline-offset-4 hover:underline"
              >
                {paper.title}
              </Link>
              <p className="text-base text-slate">
                {paper.statusText}. {paper.venue}
              </p>
            </li>
          ))}
        </ul>
      </section>
      <EntryList title="Education" entries={education} />
      <EntryList title="Experience" entries={experience} />
      <section className={section}>
        <h2 className="text-2xl font-bold tracking-tight">Skills</h2>
        <dl className="max-w-3xl space-y-4">
          {skills.map((skill) => (
            <div key={skill.area} className="sm:grid sm:grid-cols-[12rem_1fr] sm:gap-4">
              <dt className="font-bold">{skill.area}</dt>
              <dd>{skill.items}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
