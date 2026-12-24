import type { Metadata } from 'next'
import Link from 'next/link'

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
                  <pre
                    tabIndex={0}
                    aria-label="example output"
                    className="overflow-x-auto bg-panel p-4 font-mono text-sm/6 text-white"
                  >
                    {soundgateExample.output}
                  </pre>
                  <CopyText text={soundgateExample.install} name="install command for the example" />
                  <details>
                    <summary className="cursor-pointer font-semibold">
                      Show the code, 50 lines
                    </summary>
                    <p className="my-4">
                      Save it as <code className="font-mono text-base">try_soundgate.py</code> and run it
                      with Python.
                    </p>
                    <CopyText text={soundgateExample.code} name="example code" />
                  </details>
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
