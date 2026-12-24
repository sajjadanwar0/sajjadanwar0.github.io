import type { Metadata } from 'next'

import { PageTitle } from '@/components/PageTitle'
import { PaperRow } from '@/components/PaperRow'
import { TextLink } from '@/components/TextLink'
import { countsAsOf, papers } from '@/data/papers'
import { site } from '@/data/site'

export const metadata: Metadata = {
  title: 'Publications',
  description:
    'Papers by Sajjad Khan on verified control, resume and concurrency guarantees for AI agents, with code, data and BibTeX.',
  alternates: { canonical: '/publications/' },
}

export default function Publications() {
  return (
    <>
      <PageTitle title="Publications">
        <p>
          I am the sole author of every paper here. Citation counts are from Google Scholar,{' '}
          {countsAsOf}.{' '}
          <TextLink href={site.publicationsPdf}>Download the full list (PDF)</TextLink>
        </p>
      </PageTitle>
      {papers.map((paper) => (
        <PaperRow key={paper.slug} paper={paper} as="h2" />
      ))}
      <article className="grid gap-x-10 gap-y-3 border-t border-line py-9 grid-cols-1 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <div className="text-base/6 text-slate">
          <p className="font-bold text-ink">MSc dissertation</p>
          <p>UWE Bristol, 2024</p>
        </div>
        <div className="max-w-3xl">
          <h2 className="mb-4 text-2xl/8 font-bold tracking-tight">
            Image Generation Using Diffusion and Stable Diffusion Models
          </h2>
          <TextLink href="https://github.com/sajjadanwar0/uwe-research" className="text-base">
            Code<span className="sr-only"> for the dissertation</span>
          </TextLink>
        </div>
      </article>
    </>
  )
}
