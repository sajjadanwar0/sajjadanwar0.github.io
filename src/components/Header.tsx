'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { navigation, site } from '@/data/site'

export function Header() {
  const pathname = usePathname()

  return (
    <header>
      <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6">
        <Link href="/" className="flex items-center gap-3 text-xl font-bold tracking-tight">
          <svg viewBox="0 0 32 32" aria-hidden="true" className="size-8">
            <circle className="fill-go" cx="16" cy="16" r="15" />
            <path className="fill-none stroke-white" strokeWidth="3.5" d="m9 16.5 5 5 9.5-10.5" />
          </svg>
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul role="list" className="flex gap-x-3.5 text-base font-semibold sm:gap-x-8">
            {navigation.map((item) => {
              const current = pathname.startsWith(item.href.slice(0, -1))
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? 'page' : undefined}
                    className={clsx(
                      'inline-block border-b-[3px] py-1.5',
                      current ? 'border-go' : 'border-transparent hover:border-line',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </Container>
    </header>
  )
}
