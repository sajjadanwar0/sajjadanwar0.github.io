import type { Metadata } from 'next'

import { ArticleRow } from '@/components/ArticleRow'
import { PageTitle } from '@/components/PageTitle'
import { articles } from '@/data/articles'

export const metadata: Metadata = {
  title: 'Articles',
  description: 'Short articles by Sajjad Khan on what goes wrong when AI agents run for real, with code you can run.',
  alternates: { canonical: '/articles/' },
}

export default function ArticlesPage() {
  return (
    <>
      <PageTitle title="Articles">
        <p>What I found in my papers, in plain words. Two of these come with code that you can run yourself.</p>
      </PageTitle>
      <div className="max-w-3xl">
        {articles.map((article) => (
          <ArticleRow key={article.slug} article={article} as="h2" />
        ))}
      </div>
    </>
  )
}
