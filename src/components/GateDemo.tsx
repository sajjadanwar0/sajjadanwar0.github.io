'use client'

import { useState } from 'react'
import { Label, Radio, RadioGroup } from '@headlessui/react'
import clsx from 'clsx'

/**
 * The finding of "Stop Means Stop" as something to try. One agent step makes three tool calls and
 * one of them needs a human. An illustration of the measured behavior, not a live run.
 */

type Phase = 'paused' | 'approved' | 'stopped'
type Outcome = 'held' | 'leaked' | 'released' | 'dropped'

const calls = [
  { name: 'Refund the order', needsApproval: true },
  { name: 'Email the customer', needsApproval: false },
  { name: 'Update the inventory', needsApproval: false },
]

const modes = [
  { value: false, label: 'Framework alone' },
  { value: true, label: 'With SoundGate' },
]

function outcomeOf(needsApproval: boolean, gated: boolean, phase: Phase): Outcome {
  if (!gated && !needsApproval) return 'leaked'
  if (phase === 'approved') return 'released'
  return phase === 'stopped' ? 'dropped' : 'held'
}

const outcomeStyle: Record<Outcome, { text: string; token: string; position: string }> = {
  held: { text: 'Held', token: 'bg-hold', position: 'left-[calc(50%-1.875rem)]' },
  leaked: { text: 'Already ran', token: 'bg-[#ff6b74]', position: 'left-[calc(100%-1.25rem)]' },
  released: { text: 'Ran', token: 'bg-[#4fd1a0]', position: 'left-[calc(100%-1.25rem)]' },
  dropped: {
    text: 'Never ran',
    token: 'border-2 border-white/70 bg-panel',
    position: 'left-[calc(50%-1.875rem)]',
  },
}

const messages: Record<Phase, { alone: string; gated: string }> = {
  paused: {
    alone: 'The refund waits for you. The email and the inventory update ran without waiting.',
    gated: 'All three calls wait at the gate until you decide.',
  },
  approved: {
    alone: 'You approved. Two of the three calls had already run before you did.',
    gated: 'You approved, and only then did the three calls run.',
  },
  stopped: {
    alone: 'You stopped the run. The email and the inventory update had already gone through.',
    gated: 'You stopped the run, and nothing went through.',
  },
}

export function GateDemo() {
  const [gated, setGated] = useState(false)
  const [phase, setPhase] = useState<Phase>('paused')

  const message = messages[phase][gated ? 'gated' : 'alone']

  return (
    <section aria-labelledby="demo-title" className="bg-panel p-5 text-white sm:p-8">
      <h2 id="demo-title" className="text-xl font-bold tracking-tight">
        An agent wants to do three things. You are asked about one.
      </h2>

      <RadioGroup
        value={gated}
        onChange={(value: boolean) => {
          setGated(value)
          setPhase('paused')
        }}
        className="mt-5"
      >
        <Label className="sr-only">Who enforces the pause</Label>
        <div className="grid grid-cols-2 border-2 border-white/80 text-center text-base font-semibold">
          {modes.map((mode) => (
            <Radio
              key={mode.label}
              value={mode.value}
              className="cursor-pointer px-2 pt-2.5 pb-1.5 not-data-checked:hover:bg-white/10 data-checked:bg-white data-checked:text-panel"
            >
              {mode.label}
            </Radio>
          ))}
        </div>
      </RadioGroup>

      <ul role="list" className="relative mt-7">
        {calls.map((call) => {
          const outcome = outcomeOf(call.needsApproval, gated, phase)
          const style = outcomeStyle[outcome]
          const barrier = gated || call.needsApproval
          return (
            <li key={call.name} className="py-3">
              <div className="flex items-baseline justify-between gap-4 text-base">
                <span className="font-semibold">
                  {call.name}
                  {call.needsApproval && (
                    <span className="font-normal text-white/75"> (needs approval)</span>
                  )}
                </span>
                <span className="shrink-0 font-semibold">{style.text}</span>
              </div>
              <div className="relative mt-2 h-5" aria-hidden="true">
                <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-white/35" />
                <span
                  className={clsx(
                    'absolute top-0 z-10 size-5 rounded-full transition-[left] duration-700 ease-in-out motion-reduce:transition-none',
                    style.position,
                    style.token,
                  )}
                />
                {barrier && !gated && (
                  <span
                    className={clsx(
                      'absolute top-1/2 left-1/2 h-9 w-1.5 -translate-y-1/2 bg-white transition-opacity duration-300',
                      phase === 'approved' && 'opacity-25',
                    )}
                  />
                )}
              </div>
            </li>
          )
        })}
        {gated && (
          <li
            aria-hidden="true"
            role="presentation"
            className={clsx(
              'absolute top-9 bottom-0 left-1/2 w-1.5 bg-white transition-opacity duration-300',
              phase === 'approved' && 'opacity-25',
            )}
          />
        )}
      </ul>

      <p aria-live="polite" className="mt-4 min-h-14 text-base/7">
        {message}
      </p>

      <div className="mt-3 flex flex-wrap gap-3 text-base font-semibold">
        {phase === 'paused' ? (
          <>
            <button
              type="button"
              onClick={() => setPhase('stopped')}
              className="cursor-pointer bg-stop px-5 pt-2.5 pb-1.5 hover:bg-[#a91824]"
            >
              Stop the run
            </button>
            <button
              type="button"
              onClick={() => setPhase('approved')}
              className="cursor-pointer bg-white px-5 pt-2.5 pb-1.5 text-panel hover:bg-ballast"
            >
              Approve
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setPhase('paused')}
            className="cursor-pointer bg-white px-5 pt-2.5 pb-1.5 text-panel hover:bg-ballast"
          >
            Start over
          </button>
        )}
      </div>

      <p className="mt-6 border-t border-white/25 pt-4 text-base/6 text-white/80">
        This is an illustration. Measured live, 215 of 1,200 runs leaked without the gate and 0 of
        1,200 with it.
      </p>
    </section>
  )
}
