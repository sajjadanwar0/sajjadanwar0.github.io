import clsx from 'clsx'

import { figures, type Cell } from '@/data/figures'

/** A small version of the paper’s main result, shown beside it in lists. The caption carries the finding in words. */
const captions: Record<string, string> = {
  'stop-means-stop': 'Actions that slipped through: 215 of 1,200 runs alone, none with SoundGate',
  'resume-means-resume': 'Eight ways to resume, six properties. Red is violated, yellow depends or is weaker, gray is not tested',
  's-bus': 'Stale commits: 590 of 639 unchecked, 0 of 638 with S-Bus',
  'token-budgets': 'Causes in 110 catalog entries, led by retry loops',
  'concurrency-anomalies': 'Each level, L0 to L4, prevents one more anomaly',
}

const pairs: Record<string, number> = { 'stop-means-stop': 215 / 1200, 's-bus': 590 / 639 }

const cellTone: Record<Cell, string> = {
  holds: 'bg-go',
  prevented: 'bg-go',
  broken: 'bg-stop',
  possible: 'bg-[#f1b9bf]',
  depends: 'bg-hold',
  weaker: 'bg-hold',
  repeats: 'bg-hold',
  untested: 'bg-line',
}

function Picture({ slug }: { slug: string }) {
  if (slug in pairs) {
    return (
      <div className="space-y-1.5">
        <div className="h-4 bg-line">
          <div className="h-full bg-stop" style={{ width: `${pairs[slug] * 100}%` }} />
        </div>
        <div className="h-4 bg-line" />
      </div>
    )
  }
  const data = figures[slug]
  if (data?.kind === 'bars') {
    return (
      <div className="space-y-1">
        {data.rows.map((row) => (
          <div
            key={row.label}
            className="h-2 rounded-r-sm bg-navy"
            style={{ width: `${(row.bars[0].value / data.max) * 100}%` }}
          />
        ))}
      </div>
    )
  }
  if (data?.kind === 'matrix') {
    return (
      <div className="space-y-0.5">
        {data.rows.map((row, index) => (
          <div key={index} className="flex gap-0.5">
            {row.cells.map((cell, column) => (
              <span key={column} className={clsx('h-2.5 flex-1', cellTone[cell])} />
            ))}
          </div>
        ))}
      </div>
    )
  }
  return null
}

export function PaperThumb({ slug }: { slug: string }) {
  return (
    <figure className="hidden w-44 xl:block">
      <div aria-hidden="true">
        <Picture slug={slug} />
      </div>
      <figcaption className="mt-3 text-sm/5 text-slate">{captions[slug]}</figcaption>
    </figure>
  )
}
