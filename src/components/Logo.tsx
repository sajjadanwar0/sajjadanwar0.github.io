/** An AI agent reading an open book. src/app/icon.svg is the same drawing. */
export function Logo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect className="fill-panel" width="32" height="32" rx="7.5" />
      <rect className="fill-white" x="7" y="4.2" width="18" height="12.6" rx="4.6" />
      <circle className="fill-panel" cx="12.4" cy="10.5" r="2.3" />
      <circle className="fill-panel" cx="19.6" cy="10.5" r="2.3" />
      <path className="fill-hold" d="M15 28.3c-2.6-1.8-6-2.5-10.5-2.4v-7.4c4.5-.1 7.9.6 10.5 2.4zM17 28.3c2.6-1.8 6-2.5 10.5-2.4v-7.4c-4.5-.1-7.9.6-10.5 2.4z" />
    </svg>
  )
}
