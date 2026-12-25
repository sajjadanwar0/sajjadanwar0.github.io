import Link from 'next/link'

import { longDate, type Article } from '@/data/articles'

export function ArticleRow({ article, as: Heading = 'h3' }: { article: Article; as?: 'h2' | 'h3' }) {
  return (
    <article className="border-t border-line py-7">
      <p className="text-base text-slate">{longDate(article.date)}</p>
      <Heading className="mt-1 text-xl/7 font-bold tracking-tight">
        <Link
          href={`/articles/${article.slug}/`}
          className="decoration-go decoration-[3px] underline-offset-4 hover:underline"
        >
          {article.title}
        </Link>
      </Heading>
      <p className="mt-2">{article.summary}</p>
    </article>
  )
}
