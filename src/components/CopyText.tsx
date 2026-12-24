'use client'

import { useEffect, useState } from 'react'
import { CheckIcon, ClipboardDocumentIcon } from '@heroicons/react/24/outline'

export function CopyText({ text, name }: { text: string; name: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), 2500)
    return () => clearTimeout(timer)
  }, [state])

  const Icon = state === 'copied' ? CheckIcon : ClipboardDocumentIcon

  return (
    <div className="flex max-w-3xl flex-col items-start gap-3 bg-ballast p-4 sm:flex-row sm:justify-between">
      <pre className="w-full min-w-0 overflow-x-auto font-mono text-sm/6" tabIndex={0} aria-label={name}>
        {text}
      </pre>
      <button
        type="button"
        onClick={() =>
          navigator.clipboard.writeText(text).then(
            () => setState('copied'),
            () => setState('failed'),
          )
        }
        className="inline-flex shrink-0 cursor-pointer items-center gap-2 text-base font-semibold text-navy hover:text-ink"
      >
        <Icon aria-hidden="true" className="size-5" />
        <span aria-live="polite">
          {state === 'copied' ? 'Copied' : state === 'failed' ? 'Select it to copy' : 'Copy'}
        </span>
        <span className="sr-only">{name}</span>
      </button>
    </div>
  )
}
