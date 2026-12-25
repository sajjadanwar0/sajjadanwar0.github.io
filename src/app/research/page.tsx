import type { Metadata } from 'next'
import Link from 'next/link'

import { PageTitle } from '@/components/PageTitle'
import { TextLink } from '@/components/TextLink'
import { papers } from '@/data/papers'
import { directions } from '@/data/research'
import { site } from '@/data/site'

export const metadata: Metadata = {
  title: 'Research directions',
  description:
    'Open problems Sajjad Khan wants to work on: reliability of deployed AI agents, runtimes for shared state, guarantees for non-deterministic agents, and proofs that reach the running code.',
  alternates: { canonical: '/research/' },
}

export default function ResearchPage() {
  return (
    <>
      <PageTitle title="Research directions">
        <p>
          Agents now send email, move money and deploy code. The tools around them promise control:
          approve, cancel, resume. My papers show where those promises fail and repair some of them.
          These are the open problems I want to work on next.
        </p>
        {site.seeking && <p className="mt-4 font-bold text-ink">{site.seeking}</p>}
      </PageTitle>
      {directions.map((direction) => (
        <section key={direction.title} className="border-t border-line py-10">
          <h2 className="text-2xl/8 font-bold tracking-tight">{direction.title}</h2>
          <div className="mt-5 grid gap-x-14 gap-y-6 lg:grid-cols-2">
            <div>
              <h3 className="font-bold">Where it stands</h3>
              <p className="mt-1">{direction.now}</p>
            </div>
            <div>
              <h3 className="font-bold">What I want to do</h3>
              <p className="mt-1">{direction.next}</p>
            </div>
          </div>
          <p className="mt-6 text-base text-slate">
            Builds on{' '}
            {papers
              .filter((paper) => direction.papers.includes(paper.slug))
              .map((paper, index) => (
                <span key={paper.slug}>
                  {index > 0 && ' and '}
                  <Link href={`/publications/${paper.slug}/`} className="underline underline-offset-4">
                    {paper.short}
                  </Link>
                </span>
              ))}
          </p>
        </section>
      ))}
      <p className="border-t border-line pt-10">
        I would be glad to shape these around a group’s own work.{' '}
        <TextLink href={`mailto:${site.email}`}>Email me</TextLink>
      </p>
    </>
  )
}
