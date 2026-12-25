import clsx from 'clsx'

/** For next/link, which TextLink does not wrap. */
export const linkStyle =
  'font-semibold text-navy underline decoration-navy/30 decoration-2 underline-offset-4 hover:decoration-navy'

export function TextLink({ className, ...props }: React.ComponentPropsWithoutRef<'a'>) {
  return (
    <a
      className={clsx(linkStyle, className)}
      {...props}
    />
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
