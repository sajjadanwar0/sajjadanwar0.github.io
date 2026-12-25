import clsx from 'clsx'

type Step = { text: string; tone: 'plain' | 'bad' | 'good' }

const lanes: { name: string; result: string; steps: Step[] }[] = [
  {
    name: 'Framework alone',
    result: 'The rejection comes too late.',
    steps: [
      { text: 'The agent asks for a refund and an email in the same step', tone: 'plain' },
      { text: 'The refund pauses for approval', tone: 'plain' },
      { text: 'The email is sent during the pause', tone: 'bad' },
      { text: 'A person says no', tone: 'plain' },
    ],
  },
  {
    name: 'With SoundGate',
    result: 'Nothing happened, so there is nothing to undo.',
    steps: [
      { text: 'The agent asks for a refund and an email in the same step', tone: 'plain' },
      { text: 'Both calls go to the gate', tone: 'plain' },
      { text: 'The gate holds both of them', tone: 'good' },
      { text: 'A person says no, and the gate refuses both', tone: 'good' },
    ],
  },
]

const tones: Record<Step['tone'], string> = {
  plain: 'bg-ballast',
  bad: 'bg-stop text-white font-semibold',
  good: 'bg-[#dff1e9] text-[#06573a] font-semibold',
}

export function GateDiagram() {
  return (
    <figure className="border-t border-line py-10">
      <figcaption className="mb-7 text-2xl/8 font-bold tracking-tight">Where the action slips through</figcaption>
      <div className="space-y-9">
        {lanes.map((lane) => (
          <div key={lane.name}>
            <p className="font-bold">{lane.name}</p>
            <ol className="mt-3 grid gap-y-5 md:grid-cols-4 md:gap-x-9">
              {lane.steps.map((step, index) => (
                <li key={step.text} className={clsx('relative p-4 text-base/6', tones[step.tone])}>
                  {step.text}
                  {index < lane.steps.length - 1 && (
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="absolute top-full left-1/2 size-5 -translate-x-1/2 rotate-90 fill-none stroke-slate stroke-2 md:top-1/2 md:left-full md:size-7 md:translate-x-1 md:-translate-y-1/2 md:rotate-0"
                    >
                      <path d="M3 12h17m-6-6 6 6-6 6" />
                    </svg>
                  )}
                </li>
              ))}
            </ol>
            <p className="mt-3">{lane.result}</p>
          </div>
        ))}
      </div>
    </figure>
  )
}
