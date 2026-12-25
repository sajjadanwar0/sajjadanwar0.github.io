import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CodeFile } from '@/components/CodeFile'
import { CodeOutput } from '@/components/CodeOutput'
import { CopyText } from '@/components/CopyText'
import { linkStyle } from '@/components/TextLink'
import { articles, longDate, type Block } from '@/data/articles'
import { papers } from '@/data/papers'
import { site } from '@/data/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }))
}

const findArticle = (slug: string) => articles.find((article) => article.slug === slug)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = findArticle(slug)
  if (!article) return {}

  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/articles/${article.slug}/` },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.summary,
      publishedTime: article.date,
      images: [{ url: `/cards/${article.slug}.png`, width: 1200, height: 630, alt: article.title }],
    },
    twitter: { card: 'summary_large_image' },
  }
}

function BodyBlock({ block }: { block: Block }) {
  if (typeof block === 'string') return <p>{block}</p>
  if ('heading' in block) return <h2 className="pt-5 text-2xl/8 font-bold tracking-tight">{block.heading}</h2>
  if ('copy' in block) return <CopyText text={block.copy} name={block.name} />
  if ('output' in block) return <CodeOutput text={block.output} />
  if ('code' in block) return <CodeFile code={block.code} file={block.file} />
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-go">
      {block.list.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = findArticle(slug)
  if (!article) notFound()

  const paper = papers.find((item) => item.slug === article.paper)

  return (
    <article className="max-w-3xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: article.title,
            description: article.summary,
            datePublished: article.date,
            url: `${site.url}/articles/${article.slug}/`,
            author: { '@type': 'Person', name: site.name, url: site.url },
          }),
        }}
      />
      <div className="pt-10 pb-10 sm:pt-14">
        <h1 className="text-4xl/[1.1] font-extrabold tracking-tight sm:text-5xl/[1.08]">{article.title}</h1>
        <p className="mt-5 text-slate">
          {site.name}, {longDate(article.date)}
        </p>
      </div>
      <div className="space-y-5">
        {article.body.map((block, index) => (
          <BodyBlock key={index} block={block} />
        ))}
      </div>
      {paper && (
        <p className="mt-12 border-t border-line pt-7">
          The full study is{' '}
          <Link
            href={`/publications/${paper.slug}/`}
            className={linkStyle}
          >
            {paper.title}
          </Link>
          .
        </p>
      )}
    </article>
  )
}
