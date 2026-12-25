export type Entry = { title: string; place: string; dates: string; points: string[] }

export const experience: Entry[] = [
  {
    title: 'Independent Researcher',
    place: 'Self-directed, unaffiliated',
    dates: 'Oct 2024 – present',
    points: [
      'Five sole-authored papers and their five replication artifacts come from this period. Full-time since February 2026.',
      'Designed and implemented S-Bus, SoundGate and Remit in Rust, each with a model checked or proved in TLA+/TLAPS, Dafny or Verus.',
      'Ran S-Bus as a three-node Raft deployment with zero corruptions across injected leader failovers.',
    ],
  },
  {
    title: 'Software Engineer',
    place: 'SkillTech Solutions, United Kingdom',
    dates: 'Aug 2024 – Jan 2026',
    points: [
      'Built retrieval-augmented generation over enterprise compliance content: ingestion, chunking, vector retrieval and answers grounded in their sources.',
      'Built the multi-tenant serving layer around it, with per-tenant isolation and role-based access control.',
    ],
  },
  {
    title: 'Lead Developer, Distributed Backend',
    place: 'aartec Ltd, London',
    dates: 'Jan 2020 – Aug 2022',
    points: [
      'Led the design and build of distributed backend services for a multi-tenant cloud platform.',
      'Gathered requirements from clients, and interviewed, hired and managed the developers.',
    ],
  },
  {
    title: 'Backend and Distributed Systems Engineer',
    place: 'Xtendum; MindGigs',
    dates: 'Jan 2016 – Jan 2020',
    points: ['Built transactional payment flows, third-party integrations and concurrent request handling.'],
  },
]

export const education: Entry[] = [
  {
    title: 'MSc in Data Science, with Merit',
    place: 'University of the West of England (UWE Bristol)',
    dates: 'Sep 2022 – Jun 2024',
    points: [
      'Dissertation: Image Generation Using Diffusion and Stable Diffusion Models, 70/100, supervised by Dr Mahmoud Elbattah.',
    ],
  },
  {
    title: 'BSc in Computer Science',
    place: 'Virtual University of Pakistan',
    dates: 'Oct 2014 – Mar 2019',
    points: ['Four-year program taught in English, CGPA 3.29/4.00.'],
  },
]

export const skills = [
  {
    area: 'Agentic AI and ML',
    items:
      'LangGraph, CrewAI, AutoGen, LlamaIndex Workflows, OpenAI Agents SDK, Google ADK, retrieval-augmented generation, PyTorch, diffusion models',
  },
  { area: 'Systems programming', items: 'Rust (tokio, PyO3, FFI), C and C++ at BSc level, Go' },
  {
    area: 'Distributed systems',
    items:
      'Optimistic concurrency control, Raft (openraft), leader-failover testing, network namespaces, cgroup eBPF, seccomp, Landlock',
  },
  { area: 'Formal methods', items: 'TLA+, TLAPS, TLC, Dafny, Verus, Loom' },
  { area: 'Databases', items: 'PostgreSQL, Redis, MariaDB, MongoDB' },
  { area: 'Tools', items: 'Python, Linux, Git, Docker, AWS, Azure, CI/CD' },
  { area: 'Languages', items: 'English (fluent), Urdu and Pashto (native)' },
]
