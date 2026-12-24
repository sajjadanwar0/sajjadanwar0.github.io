/** Every number is copied from a table in the paper; `source` names it. */

export type Bar = { name?: string; value: number; text: string; tone: 'bad' | 'good' | 'plain' }
export type BarFigureData = {
  kind: 'bars'
  title: string
  note: string
  source: string
  /** Value that fills the full width. */
  max: number
  rows: { label: string; bars: Bar[] }[]
}

export type Cell = 'holds' | 'broken' | 'depends' | 'weaker' | 'repeats' | 'untested' | 'prevented' | 'possible'
export type MatrixFigureData = {
  kind: 'matrix'
  title: string
  note: string
  source: string
  corner: string
  columns: string[]
  rows: { label: string; detail?: string; cells: Cell[] }[]
}

export type FigureData = BarFigureData | MatrixFigureData

const leak = (label: string, leaked: number): BarFigureData['rows'][number] => ({
  label,
  bars: [
    { name: 'Alone', value: leaked, text: `${leaked} of 300`, tone: 'bad' },
    { name: 'With SoundGate', value: 0, text: '0 of 300', tone: 'good' },
  ],
})

const stale = (label: string, stale: number, total: number): BarFigureData['rows'][number] => ({
  label,
  bars: [{ value: (stale / total) * 100, text: `${stale} of ${total}`, tone: 'bad' }],
})

const count = (label: string, value: number): BarFigureData['rows'][number] => ({
  label,
  bars: [{ value, text: String(value), tone: 'plain' }],
})

export const figures: Record<string, FigureData> = {
  'stop-means-stop': {
    kind: 'bars',
    title: 'Runs in which an action went through while a human was still deciding',
    note: 'Live models on LangGraph, 300 runs each. How often a model triggers the leak varies. Once it does, the framework let the action through every time.',
    source: 'Table 5 of the preprint',
    max: 300,
    rows: [
      leak('GPT-4o', 133),
      leak('Llama 3.3 70B', 56),
      leak('Claude Sonnet 4.6', 26),
      leak('DeepSeek Chat', 0),
    ],
  },
  'resume-means-resume': {
    kind: 'matrix',
    title: 'What five frameworks do when a paused run continues',
    note: 'LangGraph runs an effect once after an interrupt but repeats it after a crash. With saved state on disk, it honors one approval at a time but uses it more than once when two processes answer together. pydantic-graph avoids repeats partly because it cannot resume at all after a crash in the middle of a step.',
    source: 'Table 5 of the preprint, releases of July 2026',
    corner: 'Framework',
    columns: [
      'Continues from the saved point',
      'Each effect runs once',
      'A new answer starts a new branch',
      'Saved state is valid',
      'An approval is used once',
      'Recovery is repeatable',
    ],
    rows: [
      { label: 'LangGraph', detail: 'in memory', cells: ['holds', 'depends', 'broken', 'broken', 'holds', 'holds'] },
      { label: 'LangGraph', detail: 'SQLite or PostgreSQL', cells: ['holds', 'depends', 'broken', 'broken', 'depends', 'holds'] },
      { label: 'LlamaIndex Workflows', detail: 'context snapshot', cells: ['holds', 'holds', 'holds', 'holds', 'holds', 'untested'] },
      { label: 'LlamaIndex Workflows', detail: 'wait_for_event', cells: ['weaker', 'weaker', 'holds', 'holds', 'holds', 'untested'] },
      { label: 'AutoGen AgentChat', detail: 'saved state', cells: ['untested', 'holds', 'untested', 'holds', 'holds', 'untested'] },
      { label: 'CrewAI', detail: '@persist', cells: ['repeats', 'repeats', 'untested', 'untested', 'untested', 'untested'] },
      { label: 'CrewAI', detail: 'checkpoints', cells: ['broken', 'broken', 'untested', 'untested', 'untested', 'untested'] },
      { label: 'pydantic-graph', detail: 'file persistence', cells: ['holds', 'holds', 'untested', 'holds', 'holds', 'untested'] },
    ],
  },
  's-bus': {
    kind: 'bars',
    title: 'Stale commits when S-Bus checking is turned off',
    note: 'A stale commit is one based on information that had already changed. Four agents plan a data pipeline together, in eight domains. With checking turned on, 0 of 638 commits were stale.',
    source: 'Table 10 of the preprint',
    max: 100,
    rows: [
      stale('Healthcare', 75, 80),
      stale('Social', 75, 80),
      stale('E-commerce', 74, 80),
      stale('Gaming', 74, 80),
      stale('IoT', 74, 80),
      stale('Supply chain', 74, 80),
      stale('Ad tech', 73, 80),
      stale('Financial', 71, 79),
    ],
  },
  'token-budgets': {
    kind: 'bars',
    title: 'What makes agents overspend',
    note: 'All 110 catalog entries: the 63 confirmed incidents plus 47 supporting entries. The grouping is exploratory. Two raters agreed only moderately on it (κ = 0.44), so read the order rather than the exact counts.',
    source: 'Section 2.5 of the preprint',
    max: 27,
    rows: [
      count('Retry loops', 27),
      count('Cost not visible or misreported', 22),
      count('Context that keeps growing', 13),
      count('Storage that keeps growing', 13),
      count('No budget control at all', 12),
      count('Work handed to sub-agents', 11),
      count('Provider options silently dropped', 6),
      count('Images and other media', 6),
    ],
  },
  'concurrency-anomalies': {
    kind: 'matrix',
    title: 'Each level rules out one more way for agents to go wrong',
    note: 'L1 runs in deployed runtimes. L2 is verified and was run live with three model families. L3 and L4 are verified as executable code and tested under adversarial schedules.',
    source: 'Tables 1 and 2 of the preprint',
    corner: 'Level',
    columns: [
      'Acting on a value that has changed',
      'Building on work that was undone',
      'Effects landing in the wrong order',
      'Calling a tool that is gone',
    ],
    rows: [
      { label: 'L0', cells: ['possible', 'possible', 'possible', 'possible'] },
      { label: 'L1', cells: ['prevented', 'possible', 'possible', 'possible'] },
      { label: 'L2', cells: ['prevented', 'prevented', 'possible', 'possible'] },
      { label: 'L3', cells: ['prevented', 'prevented', 'prevented', 'possible'] },
      { label: 'L4', cells: ['prevented', 'prevented', 'prevented', 'prevented'] },
    ],
  },
}
