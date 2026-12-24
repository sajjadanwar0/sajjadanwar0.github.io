import type { Entry } from '@/data/cv'

export function EntryList({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <section className="grid gap-x-10 gap-y-6 border-t border-line py-10 grid-cols-1 lg:grid-cols-[13rem_minmax(0,1fr)]">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <div className="max-w-3xl space-y-9">
        {entries.map((entry) => (
          <article key={entry.title}>
            <h3 className="text-xl font-bold">{entry.title}</h3>
            <p className="text-base text-slate">
              {entry.place}, {entry.dates}
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-slate">
              {entry.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
