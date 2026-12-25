import type { Metadata } from 'next'
import Link from 'next/link'

import { CodeFile } from '@/components/CodeFile'
import { CodeOutput } from '@/components/CodeOutput'
import { CopyText } from '@/components/CopyText'
import { PageTitle } from '@/components/PageTitle'
import { LinkRow } from '@/components/TextLink'
import { soundgateExample } from '@/data/examples'
import { papers } from '@/data/papers'
import { software } from '@/data/software'

export const metadata: Metadata = {
  title: 'Software',
  description:
    'Open-source Rust packages, proofs and datasets behind the papers: soundgate, remit-contract, sbus, token-budgets and mac-consistency.',
  alternates: { canonical: '/software/' },
}

export default function SoftwarePage() {
  return (
    <>
      <PageTitle title="Software">
        <p>
          Each paper comes with public code, proofs and data. Two of the Rust cores install directly
          from PyPI.
        </p>
      </PageTitle>
      {software.map((item) => {
        const paper = papers.find(({ slug }) => slug === item.paper)
        return (
          <section
            key={item.name}
            className="grid gap-x-10 gap-y-4 border-t border-line py-10 grid-cols-1 lg:grid-cols-[13rem_minmax(0,1fr)]"
          >
            <h2 className="text-2xl/8 font-bold tracking-tight">{item.name}</h2>
            <div className="max-w-3xl space-y-4">
              <p className="text-xl/8 font-semibold">{item.what}</p>
              <p>{item.detail}</p>
              {item.install && <CopyText text={item.install} name={`install command for ${item.name}`} />}
              <LinkRow links={item.links} of={item.name} />
              {item.name === 'soundgate' && (
                <div className="space-y-4 pt-4">
                  <h3 className="text-xl font-bold">See the leak yourself</h3>
                  <p>
                    A LangGraph step asks a human for approval, and another call in the same step sends
                    an email. This short script runs both ways. It takes a few seconds and needs no API
                    key. With {soundgateExample.versions} it prints:
                  </p>
                  <CodeOutput text={soundgateExample.output} />
                  <CopyText text={soundgateExample.install} name="install command for the example" />
                  <CodeFile code={soundgateExample.code} file="try_soundgate.py" />
                </div>
              )}
              {paper && (
                <p className="text-base text-slate">
                  From the paper{' '}
                  <Link href={`/publications/${paper.slug}/`} className="underline underline-offset-4">
                    {paper.short}
                  </Link>
                </p>
              )}
            </div>
          </section>
        )
      })}
    </>
  )
}
