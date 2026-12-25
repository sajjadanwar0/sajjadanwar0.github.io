import type { Metadata } from 'next'

import '@fontsource-variable/overpass/wght.css'
import '@fontsource-variable/overpass-mono/wght.css'
import './globals.css'

import { Container } from '@/components/Container'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { profiles, site } from '@/data/site'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Sajjad Khan: agentic AI, runtime reliability, formal methods',
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: { type: 'website', siteName: site.name, locale: 'en_US', images: [{ url: '/cards/home.png', width: 1200, height: 630, alt: site.name }] },
  twitter: { card: 'summary_large_image' },
}

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  image: `${site.url}${site.photo}`,
  email: `mailto:${site.email}`,
  jobTitle: 'Independent Researcher',
  knowsAbout: ['Agentic AI', 'Multi-Agent Systems', 'Runtime Verification', 'Software Reliability', 'Formal Methods'],
  sameAs: profiles.map((profile) => profile.href),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-hold focus:p-3 focus:font-semibold"
        >
          Skip to content
        </a>
        <Header />
        <main id="content">
          <Container>{children}</Container>
        </main>
        <Footer />
      </body>
    </html>
  )
}
