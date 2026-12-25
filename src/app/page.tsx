import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline'

import { GateDemo } from '@/components/GateDemo'
import { PaperRow } from '@/components/PaperRow'
import { TextLink } from '@/components/TextLink'
import { countsAsOf, independentCitations, papers, totalCitations } from '@/data/papers'
import { news } from '@/data/news'
import { site } from '@/data/site'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const selected = papers.filter((paper) => paper.status !== 'preprint')
const featured = papers.flatMap((paper) =>
  paper.citedBy.flatMap((work) => (work.featured ? [{ ...work, group: work.featured.group, paper }] : [])),
)

export default function Home() {
  return (
    <>
      <div className="grid items-center gap-x-14 gap-y-12 pt-8 pb-20 sm:pt-12 lg:grid-cols-2">
        <div>
          <h1 className="text-[2.75rem]/[1.05] font-extrabold tracking-tight sm:text-6xl/[1.03]">
            When you tell an AI agent to stop, it should stop.
          </h1>
          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-start">
            {/* The photo has a white background; multiply lets the tile color show through it. */}
            <div className="w-36 shrink-0 bg-[#dfe7f1] sm:w-40">
              <img
                src={site.photo}
                alt="Sajjad Khan"
                width={640}
                height={800}
                className="h-auto w-full mix-blend-multiply"
              />
            </div>
            <div className="max-w-xl space-y-4">
              <p>
                I am Sajjad Khan, an independent researcher in agentic AI. I work on the runtimes that
                agents run on, and on making them reliable. I measure whether approve, cancel and
                resume really work, build the repairs in Rust, and prove models of them correct.
              </p>
              {site.seeking && (
                <p className="font-bold">
                  {site.seeking} <TextLink href={`mailto:${site.email}`}>Email me</TextLink> or see{' '}
                  <TextLink href="/research/">what I want to work on</TextLink>.
                </p>
              )}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/publications/"
              className="bg-navy px-6 pt-3.5 pb-2.5 font-semibold text-white hover:bg-ink"
            >
              Read the papers
            </Link>
            <TextLink href={site.cv} className="inline-flex items-center gap-2">
              <ArrowDownTrayIcon aria-hidden="true" className="size-5" />
              Download CV (PDF)
            </TextLink>
          </div>
        </div>
        <GateDemo />
      </div>

      <section aria-labelledby="papers">
        <h2 id="papers" className="pb-8 text-3xl font-extrabold tracking-tight">
          Published and under review
        </h2>
        {selected.map((paper) => (
          <PaperRow key={paper.slug} paper={paper} />
        ))}
        <p className="border-t border-line pt-7">
          <Link
            href="/publications/"
            className="font-semibold text-navy underline decoration-navy/30 decoration-2 underline-offset-4 hover:decoration-navy"
          >
            See all {papers.length} papers
          </Link>
        </p>
      </section>

      <section aria-labelledby="news" className="grid gap-x-14 gap-y-5 pt-20 lg:grid-cols-2">
        <h2 id="news" className="text-3xl font-extrabold tracking-tight">
          News
        </h2>
        <dl className="max-w-2xl space-y-5">
          {news.map((item) => (
            <div key={item.text}>
              <dt className="text-base text-slate">{item.date}</dt>
              <dd>
                {item.text} <TextLink href={item.link.href}>{item.link.label}</TextLink>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="cited" className="pt-24">
        <h2 id="cited" className="text-3xl font-extrabold tracking-tight">
          Who is citing this work
        </h2>
        <p className="mt-4 max-w-2xl pb-8 text-slate">
          The papers had {totalCitations} citations on Google Scholar in {countsAsOf},{' '}
          {independentCitations} of them from other authors. These are six of the citing papers.
        </p>
        <ul role="list" className="grid gap-x-14 lg:grid-cols-2">
          {featured.map((work) => (
            <li key={work.title} className="border-t border-line py-6">
              <h3 className="text-xl font-bold">{work.group}</h3>
              <p className="mt-1">
                {work.href ? <TextLink href={work.href}>{work.title}</TextLink> : work.title}
              </p>
              <p className="mt-2 text-base/6 text-slate">
                On{' '}
                <Link href={`/publications/${work.paper.slug}/`} className="underline underline-offset-4">
                  {work.paper.short}
                </Link>
                . {work.note}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="about" className="grid gap-x-14 gap-y-5 pt-20 lg:grid-cols-2">
        <h2 id="about" className="text-3xl font-extrabold tracking-tight">
          How I work
        </h2>
        <div className="max-w-2xl space-y-5">
          <p>
            Most of my papers combine the same steps. I measure how real agent frameworks or databases
            behave, build a working system in Rust, and test it under concurrency and failure. I then
            back it with a proof of its model in TLA+ or Verus. I also report where the guarantee stops
            holding. Every artifact is public, so anyone can check a result.
          </p>
          <p>
            My interests are agent runtimes, durable execution, reliability under crashes and
            concurrency, human oversight and runtime monitoring. Formal methods support all of them.
          </p>
          <p>
            Before research I spent about eight years building backend systems, including two and a half
            years leading a team in London.
          </p>
          <p>
            I follow agentic AI closely. I read the new papers, books and news, and I try out new agent
            tools myself.
          </p>
        </div>
      </section>
    </>
  )
}
