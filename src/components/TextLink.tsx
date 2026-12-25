import clsx from 'clsx'

/** For next/link, which TextLink does not wrap. */
export const linkStyle =
  'font-semibold text-navy underline decoration-navy/30 decoration-2 underline-offset-4 hover:decoration-navy'

/** Other websites and PDFs open in a new tab, so the reader does not lose this site. */
const leavesSite = (href = '') => /^https?:/.test(href) || href.endsWith('.pdf')

export function TextLink({ className, children, rel, ...props }: React.ComponentPropsWithoutRef<'a'>) {
  const newTab = leavesSite(props.href)
  return (
    <a
      className={clsx(linkStyle, className)}
      target={newTab ? '_blank' : undefined}
      rel={clsx(rel, newTab && 'noopener') || undefined}
      {...props}
    >
      {children}
      {newTab && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}

export function LinkRow({ links, of }: { links: { label: string; href: string }[]; of: string }) {
  return (
    <ul role="list" className="flex flex-wrap gap-x-6 gap-y-2 text-base">
      {links.map((link) => (
        <li key={link.href}>
          <TextLink href={link.href}>
            {link.label}
            <span className="sr-only"> for {of}</span>
          </TextLink>
        </li>
      ))}
    </ul>
  )
}
