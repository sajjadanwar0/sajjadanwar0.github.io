import Link from 'next/link'
import clsx from 'clsx'

import { PaperThumb } from '@/components/PaperThumb'
import { LinkRow } from '@/components/TextLink'
import { withPdf, type Paper } from '@/data/papers'

export function PaperRow({ paper, as: Heading = 'h3' }: { paper: Paper; as?: 'h2' | 'h3' }) {
  return (
    <article className="grid gap-x-10 gap-y-3 border-t border-line py-9 grid-cols-1 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[13rem_minmax(0,1fr)_11rem]">
      <div className="text-base/6 text-slate">
        <p className={clsx('font-bold', paper.status === 'published' ? 'text-go' : 'text-ink')}>
          {paper.statusText}
        </p>
        <p>{paper.venue}</p>
        <p className="mt-2">Cited by {paper.citations}</p>
      </div>
      <div className="max-w-3xl">
        <Heading className="text-2xl/8 font-bold tracking-tight">
          <Link
            href={`/publications/${paper.slug}/`}
            className="decoration-go decoration-[3px] underline-offset-4 hover:underline"
          >
            {paper.title}
          </Link>
        </Heading>
        <p className="mt-3 mb-4">{paper.finding}</p>
        <LinkRow links={withPdf(paper)} of={paper.short} />
      </div>
      <PaperThumb slug={paper.slug} />
    </article>
  )
}
