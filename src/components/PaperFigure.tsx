import clsx from 'clsx'

import { figures, type Bar, type BarFigureData, type Cell, type MatrixFigureData } from '@/data/figures'

const barTone: Record<Bar['tone'], string> = {
  bad: 'bg-stop',
  good: 'bg-go',
  plain: 'bg-navy',
}

const cellStyle: Record<Cell, { text: string; className: string }> = {
  holds: { text: 'Holds', className: 'bg-[#dff1e9] text-[#06573a]' },
  prevented: { text: 'Prevented', className: 'bg-[#dff1e9] text-[#06573a]' },
  broken: { text: 'Violated', className: 'bg-stop font-bold text-white' },
  depends: { text: 'Depends', className: 'bg-hold font-bold text-ink' },
  weaker: { text: 'Weaker, as documented', className: 'bg-[#fdf0cc] text-ink' },
  repeats: { text: 'Repeats work, undocumented', className: 'bg-[#fdf0cc] text-ink' },
  possible: { text: 'Can happen', className: 'bg-[#fbe3e5] text-[#8c1420]' },
  untested: { text: 'Not tested', className: 'text-slate' },
}

function Bars({ data }: { data: BarFigureData }) {
  return (
    <dl className="max-w-4xl space-y-5">
      {data.rows.map((row) => (
        <div key={row.label} className="grid gap-x-6 gap-y-1.5 sm:grid-cols-[14rem_minmax(0,1fr)]">
          <dt className="text-base/6 font-semibold">{row.label}</dt>
          <dd className="space-y-1.5">
            {row.bars.map((bar) => (
              <div key={bar.name ?? 'value'} className="flex items-center gap-3 text-base/6">
                {bar.name && <span className="w-32 shrink-0 text-slate">{bar.name}</span>}
                <span className="relative h-4 min-w-0 flex-1" aria-hidden="true">
                  <span
                    className={clsx('absolute inset-y-0 left-0 rounded-r-sm', barTone[bar.tone])}
                    style={{ width: `${(bar.value / data.max) * 100}%` }}
                  />
                </span>
                <span className="w-24 shrink-0 whitespace-nowrap tabular-nums">{bar.text}</span>
              </div>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function Matrix({ data }: { data: MatrixFigureData }) {
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={data.title}>
      <table
        className={clsx(
          'border-separate border-spacing-0.5 text-left text-sm/5',
          data.columns.length > 4 ? 'w-full min-w-3xl' : 'w-full max-w-4xl min-w-lg',
        )}
      >
        <thead>
          <tr>
            <th scope="col" className="sticky left-0 bg-white p-2 align-bottom font-semibold">
              {data.corner}
            </th>
            {data.columns.map((column) => (
              <th key={column} scope="col" className={clsx('p-2 align-bottom font-semibold', data.columns.length > 4 ? 'w-[13%]' : 'w-[22%]')}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row) => (
            <tr key={`${row.label} ${row.detail}`}>
              <th scope="row" className="sticky left-0 bg-white p-2 text-base/5 font-semibold">
                {row.label}
                {row.detail && <span className="block text-sm/5 font-normal text-slate">{row.detail}</span>}
              </th>
              {row.cells.map((cell, index) => (
                <td key={data.columns[index]} className={clsx('p-2', cellStyle[cell].className)}>
                  {cellStyle[cell].text}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function PaperFigure({ slug }: { slug: string }) {
  const data = figures[slug]
  if (!data) return null

  return (
    <figure className="border-t border-line py-10">
      <figcaption className="mb-7 max-w-3xl text-2xl/8 font-bold tracking-tight">{data.title}</figcaption>
      {data.kind === 'bars' ? <Bars data={data} /> : <Matrix data={data} />}
      <p className="mt-7 max-w-3xl text-base/6 text-slate">
        {data.note} Source: {data.source}.
      </p>
    </figure>
  )
}
