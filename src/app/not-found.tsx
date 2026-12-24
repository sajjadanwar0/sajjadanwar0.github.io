import type { Metadata } from 'next'
import Link from 'next/link'

import { PageTitle } from '@/components/PageTitle'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <PageTitle title="This page does not exist">
      <p>
        The address may have changed. The papers are all on the{' '}
        <Link href="/publications/" className="font-semibold text-navy underline underline-offset-4">
          publications page
        </Link>
        .
      </p>
    </PageTitle>
  )
}
