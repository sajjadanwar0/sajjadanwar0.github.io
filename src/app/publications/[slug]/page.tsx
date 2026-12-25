import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CopyText } from '@/components/CopyText'
import { LinkRow, linkStyle, TextLink } from '@/components/TextLink'
import { GateDiagram } from '@/components/GateDiagram'
import { PaperFigure } from '@/components/PaperFigure'
import { abstracts } from '@/data/abstracts'
import { articles } from '@/data/articles'
import { cardPath, countsAsOf, papers, pdfPath, withPdf } from '@/data/papers'
import { site } from '@/data/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return papers.map((paper) => ({ slug: paper.slug }))
}

const findPaper = (slug: string) => papers.find((paper) => paper.slug === slug)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const paper = findPaper(slug)
  if (!paper) return {}

  // The citation_* tags are what Google Scholar and Zotero read.
  return {
    title: paper.title,
    description: paper.finding,
    alternates: { canonical: `/publications/${paper.slug}/` },
    openGraph: {
      type: 'article',
      title: paper.title,
      description: paper.finding,
      images: [{ url: cardPath(paper), width: 1200, height: 630, alt: paper.title }],
    },
    twitter: { card: 'summary_large_image' },
    other: {
      citation_title: paper.title,
      citation_author: 'Khan, Sajjad',
      citation_publication_date: paper.date,
      citation_arxiv_id: paper.arxiv,
      citation_pdf_url: `${site.url}${pdfPath(paper)}`,
      ...(paper.journal && {
        citation_journal_title: paper.journal.name,
        citation_volume: paper.journal.volume,
        citation_firstpage: paper.journal.firstPage,
        citation_lastpage: paper.journal.lastPage,
        citation_doi: paper.journal.doi,
      }),
    },
  }
}

export default async function PaperPage({ params }: Props) {
  const { slug } = await params
  const paper = findPaper(slug)
  if (!paper) notFound()

  const section = 'grid gap-x-10 gap-y-5 border-t border-line py-10 grid-cols-1 lg:grid-cols-[13rem_minmax(0,1fr)]'
  const heading = 'text-2xl/8 font-bold tracking-tight'
  const article = articles.find((item) => item.paper === paper.slug)
  const independent = paper.citations - paper.selfCitations

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ScholarlyArticle',
            headline: paper.title,
            abstract: abstracts[paper.slug].join(' '),
            datePublished: paper.date.replaceAll('/', '-'),
            url: `${site.url}/publications/${paper.slug}/`,
            sameAs: paper.links.map((link) => link.href),
            author: { '@type': 'Person', name: site.name, url: site.url },
          }),
        }}
      />
      <div className="pt-10 pb-12 sm:pt-14">
        <h1 className="max-w-4xl text-3xl/9 font-extrabold tracking-tight sm:text-[2.75rem]/[1.1]">
          {paper.title}
        </h1>
        <p className="mt-5 text-slate">
          Sajjad Khan. {paper.statusText}
          {paper.status === 'published' ? ' in ' : paper.status === 'review' ? '. Preprint on ' : ' on '}
          {paper.venue}.
        </p>
        <p className="mt-6 mb-7 max-w-3xl text-xl/8">{paper.finding}</p>
        <LinkRow links={withPdf(paper)} of={paper.short} />
        {article && (
          <p className="mt-6">
            In plain words:{' '}
            <Link
              href={`/articles/${article.slug}/`}
              className={linkStyle}
            >
              {article.title}
            </Link>
          </p>
        )}
      </div>

      {paper.slug === 'stop-means-stop' && <GateDiagram />}
      <PaperFigure slug={paper.slug} />

      <section className={section}>
        <h2 className={heading}>What it shows</h2>
        <ul className="max-w-3xl list-disc space-y-3 pl-5 marker:text-go">
          {paper.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <section className={section}>
        <h2 className={heading}>Abstract</h2>
        <div className="max-w-3xl space-y-4">
          {abstracts[paper.slug].map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {paper.install && (
        <section className={section}>
          <h2 className={heading}>Install</h2>
          <CopyText text={paper.install} name="install command" />
        </section>
      )}

      <section className={section}>
        <h2 className={heading}>Cite this paper</h2>
        <CopyText text={paper.bibtex} name="BibTeX entry" />
      </section>

      <section className={section}>
        <h2 className={heading}>Cited by</h2>
        <div className="max-w-3xl">
          <p className="text-slate">
            {paper.citations} citations on Google Scholar in {countsAsOf}
            {paper.selfCitations > 0 && `, ${independent} of them from other authors`}.
            {paper.citedBy.length < independent && ` ${paper.citedBy.length} are listed here.`}
          </p>
          <ul role="list" className="mt-6 space-y-6">
            {paper.citedBy.map((work) => (
              <li key={work.title}>
                <p>{work.href ? <TextLink href={work.href}>{work.title}</TextLink> : <b>{work.title}</b>}</p>
                <p className="mt-1 text-base/6 text-slate">
                  {work.authors && `${work.authors.replace(/\.$/, '')}. `}
                  {work.where}.
                </p>
                {work.note && <p className="mt-1 text-base/6">{work.note}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  )
}
