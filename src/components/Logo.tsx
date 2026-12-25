/** An open book with three connected agents growing out of it. src/app/icon.svg is the same drawing. */
export function Logo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect className="fill-go" width="32" height="32" rx="7.5" />
      <path className="fill-white" d="M15.2 28c-2.7-2-6.3-2.9-10.7-2.8v-8.7c4.4-.1 8 .8 10.7 2.8zM16.8 28c2.7-2 6.3-2.9 10.7-2.8v-8.7c-4.4-.1-8 .8-10.7 2.8z" />
      <path className="fill-none stroke-white" strokeWidth="2.2" d="M16 18V7M16 15 8 9.5M16 15l8-5.5" />
      <circle className="fill-hold" cx="16" cy="6.2" r="3.4" />
      <circle className="fill-white" cx="7.5" cy="9.8" r="3" />
      <circle className="fill-white" cx="24.5" cy="9.8" r="3" />
    </svg>
  )
}
