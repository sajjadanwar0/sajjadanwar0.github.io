import type { PaperLink } from './papers'

export type Software = {
  name: string
  what: string
  detail: string
  install?: string
  paper: string
  links: PaperLink[]
}

const gh = 'https://github.com/sajjadanwar0'

export const software: Software[] = [
  {
    name: 'soundgate',
    what: 'A gate that agent tool calls pass through before they take effect.',
    detail:
      'Rust core with native PyO3 and pure-Python clients. The repository holds the probe suites, the reproducibility receipts and the verification targets for all four tiers.',
    install: 'pip install soundgate',
    paper: 'stop-means-stop',
    links: [
      { label: 'PyPI', href: 'https://pypi.org/project/soundgate/' },
      { label: 'Repository', href: `${gh}/soundgate-paper` },
    ],
  },
  {
    name: 'remit-contract',
    what: 'Decides what may run again when a paused agent resumes.',
    detail:
      'A resume sequencer and effect ledger. Rust core with PyO3 bindings and a LangGraph checkpointer shim that makes no decisions of its own. The repository holds the 47-probe conformance suite, the TLA+ models and the Verus proof targets.',
    install: 'pip install remit-contract',
    paper: 'resume-means-resume',
    links: [
      { label: 'PyPI', href: 'https://pypi.org/project/remit-contract/' },
      { label: 'Repository', href: `${gh}/resume-contract` },
      { label: 'Zenodo archive', href: 'https://doi.org/10.5281/zenodo.23755585' },
    ],
  },
  {
    name: 'sbus',
    what: 'Middleware that keeps concurrent agents from committing stale writes.',
    detail:
      'A Rust workspace of about 6,500 lines: an async server, baseline database adapters and a transparent proxy for several LLM APIs.',
    paper: 's-bus',
    links: [
      { label: 'Repository', href: `${gh}/sbus` },
      { label: 'Dataset', href: 'https://huggingface.co/datasets/sajjadanwar0/sbus-benchmarks' },
    ],
  },
  {
    name: 'token-budgets',
    what: 'A Rust crate that makes misusing an LLM budget a compile error.',
    detail:
      'About 1,180 lines with no unsafe code, published with the incident catalog across 21 sub-projects in 18 ecosystems.',
    paper: 'token-budgets',
    links: [
      { label: 'Repository', href: `${gh}/token-budgets` },
      { label: 'Dataset', href: 'https://huggingface.co/datasets/sajjadanwar0/token-budgets-catalog' },
    ],
  },
  {
    name: 'mac-consistency',
    what: 'Specifications and verified detectors for multi-agent concurrency anomalies.',
    detail:
      'TLA+ and Verus mechanizations of the consistency lattice. The Rust runtime and the pilot harness live in companion repositories.',
    paper: 'concurrency-anomalies',
    links: [{ label: 'Repository', href: `${gh}/mac-consistency` }],
  },
]
