/** Everything the site says about the papers. Counts come from Google Scholar on `countsAsOf`. */

export const countsAsOf = 'January 2027'

export type PaperLink = { label: string; href: string }

export type CitingWork = {
  authors: string
  title: string
  where: string
  href?: string
  note?: string
  /** Shown on the home page. */
  featured?: { group: string }
}

export type Paper = {
  slug: string
  short: string
  title: string
  status: 'published' | 'review' | 'preprint'
  statusText: string
  venue: string
  date: string
  arxiv: string
  finding: string
  points: string[]
  links: PaperLink[]
  install?: string
  citations: number
  /** Citations from my own other papers, counted inside `citations`. */
  selfCitations: number
  citedBy: CitingWork[]
  bibtex: string
  journal?: { name: string; volume: string; firstPage: string; lastPage: string; doi: string }
}

const arxiv = (id: string) => `https://arxiv.org/abs/${id}`
const repo = (name: string) => `https://github.com/sajjadanwar0/${name}`

export const papers: Paper[] = [
  {
    slug: 'stop-means-stop',
    short: 'Stop Means Stop',
    title:
      'Stop Means Stop: Measuring and Repairing the Enforcement Gap in Agent-Framework Control Primitives',
    status: 'published',
    statusText: 'Published',
    venue: 'IEEE Access, vol. 14, pp. 168675–168700, 2026',
    date: '2026/10/05',
    arxiv: '2607.14166',
    finding:
      'Five of the six agent frameworks tested can pause for a human’s approval. In all five, other tool calls in the same step still run during the pause. SoundGate, a Rust gate with a machine-checked model, holds them until the human decides.',
    points: [
      'Tests whether approval, cancellation and timeout actually bind in six production agent frameworks. Every framework that ships a pre-execution approval gate runs sibling effects during the human’s pause. In 1,000 randomized LangGraph workflows, all 577 effects in the same step as the gate leaked.',
      'In live LangGraph runs with four models, 215 of 1,200 runs leak without the gate and 0 of 1,200 leak with it. LlamaIndex Workflows and LangGraph.js leak too, in 121 and 143 of 300 runs. Under prompt injection, all 121 runs in which the model took the bait leaked without the gate, and 0 of 400 leaked with it.',
      'SoundGate is checked in four tiers: Verus, TLC model checking to 74.8 million distinct states, a TLAPS inductive proof with 68 obligations, and Loom on the deployed concurrent Rust. Differential testing over 12 million operations connects the model to the code.',
      'A 30-minute crash soak of the durable gate covered 3.43 million operations and 72 SIGKILL crash and restart cycles, with zero safety violations.',
      'The exposure is bounded. On naturalistic τ-bench episodes models serialize their writes, so the gap stays latent. It becomes reachable under plan shapes that frontier models emit at rates up to 14%.',
    ],
    links: [
      { label: 'IEEE Access', href: 'https://doi.org/10.1109/ACCESS.2026.3740448' },
      { label: 'arXiv', href: arxiv('2607.14166') },
      { label: 'Code and artifact', href: repo('soundgate-paper') },
      { label: 'PyPI', href: 'https://pypi.org/project/soundgate/' },
    ],
    install: 'pip install soundgate',
    citations: 17,
    selfCitations: 1,
    citedBy: [
      {
        authors: 'Zhang, Sharma, Vegesna, Fu, Liu and Krishnamurthy (NVIDIA)',
        title: 'Serving a Revisable World: Versioned Execution for Interruptible Agents',
        where: 'arXiv, October 2026',
        href: arxiv('2610.01160'),
        note: 'Cites it among the interruption and stop-enforcement studies that motivate its vLLM serving control plane.',
        featured: { group: 'NVIDIA' },
      },
      {
        authors:
          'Staufer, Boger, Galeev, Yang and six co-authors (SASH, Concordia AI, University of Pennsylvania, Harvard Kennedy School, Oxford Martin AI Governance Initiative, Hugging Face, GovAI)',
        title: 'Coordinating AI Agent Emergency Shutdowns',
        where: 'arXiv, December 2026',
        href: arxiv('2612.29291'),
        note: 'Cites it as one of two references for more reliable technical shutdown controls.',
        featured: { group: 'Harvard, Oxford, Hugging Face and GovAI' },
      },
      {
        authors: 'Kaczmarek',
        title: 'When You Tell an AI Agent to Stop, What Actually Stops? HaltBench and the Evidence for Permission Withdrawal',
        where: 'arXiv, December 2026',
        href: arxiv('2612.20191'),
        note: 'Describes its tests of the OpenAI Agents SDK 0.24.0 as a conceptual replication of the surviving-worker results.',
      },
      {
        authors: 'Bora (Georgia Tech)',
        title: 'A Restart Is Not Permission: When an Agent Gate Forgets “No”',
        where: 'Apart Research incident-response sprint report, September 2026 (not currently on Google Scholar)',
        href: 'https://pys8vc40ox3z7qxp.public.blob.vercel-storage.com/files/3a2f7a366143ba50-f54638af-31fd-40ff-9022-1a3d9350b49f-incident-sprint-report.pdf',
        note: 'Stress-tests the gate’s write-ahead-log recovery and proposes a recovery barrier. The fix shipped in soundgate 0.1.4 with Bora’s test added and credited.',
        featured: { group: 'Georgia Tech' },
      },
      {
        authors: 'Ayaou (INSA Strasbourg)',
        title: 'Repeated and Misapplied Human Approvals of Tool Calls: A Study of Twelve LLM Agent Frameworks',
        where: 'arXiv, December 2026',
        href: arxiv('2612.44732'),
        note: 'Cites it among gates that let an authorization be used, or an action run, only once.',
      },
      {
        authors: 'Ejaz (North American University)',
        title: 'Revoking Delegated Access in AI Agents: A Structured Survey of Mechanisms, Assumptions, and Reported Evidence',
        where: 'SSRN, December 2026',
        href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7805462',
      },
      {
        authors: 'Ahmad',
        title: 'At Least 99% AI Sovereignty: First Look—Should AI Be in Control of at Least 99% of the Work?',
        where: 'Preprints.org, December 2026',
        href: 'https://doi.org/10.20944/preprints202612.0410.v1',
      },
      {
        authors: 'Xie, Xie, Ran, Yang and Xie (Harbin Institute of Technology, Fudan, Renmin, Peking University)',
        title: 'Tell Only What You Know: An Empirical Study of How Coding-Agent Harnesses Report Interrupted Tool Calls',
        where: 'arXiv, December 2026',
        href: arxiv('2612.46686'),
        note: 'Cites it for its tests of execution controls across six open frameworks, and studies resumed history in production coding agents.',
      },
      {
        authors: 'Zhan, Forough, Zhang, Li, Ma and Haddadi (Imperial College London, University of Oxford)',
        title: 'Airlock: Bounding the Multi-Agent Blast Radius via Selective Online Containment',
        where: 'arXiv, November 2026 (not yet on Google Scholar)',
        href: arxiv('2611.06727'),
        note: 'Cites SoundGate among framework controls, for fencing in-flight side effects on cancellation.',
      },
      {
        authors: 'Xu, Liu, Liu and Lu (Carnegie Mellon, San Francisco State)',
        title: 'Self-Induced Livelock in LLM Agent Harnesses',
        where: 'arXiv, December 2026',
        href: arxiv('2612.29384'),
        note: 'Cites it, with two of my other papers, as agent-runtime work verified for safety and resumption.',
      },
      {
        authors: 'Zhu (Accentrust, Georgia Tech) and Wang (Accentrust, UIUC)',
        title: 'Authorization Revocation for Long-Running AI Agents: Root-Scoped Quiescence under Delegation and Asynchronous Execution',
        where: 'arXiv, September 2026',
        href: arxiv('2609.21284'),
      },
      {
        authors: 'Zhu and Wang (Accentrust)',
        title: 'Authorization for Self-Modifying AI Agent Populations: Conserving Authority across Replacement, Forking, and Rollback',
        where: 'arXiv, October 2026',
        href: arxiv('2610.00347'),
      },
      {
        authors: 'Barri (Johns Hopkins) and Peddinti (University of Maryland)',
        title: 'When Cancel Is Not a Cut: Synthesizing Cross-Layer Containment for Networked A2A Agents',
        where: 'SSRN, September 2026',
        href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7447560',
      },
      {
        authors: 'Santos-Grueiro',
        title: 'When Does Authorization End? Effect Closure at Provider Boundaries',
        where: 'arXiv, September 2026',
        href: arxiv('2609.02866'),
      },
      {
        authors: 'Lütje',
        title: 'The Mechanics of a Swarm: A Reproducible External Reconstruction of an Unintended Agent-Coordination Episode on a Third-Party Wiki',
        where: 'arXiv, September 2026',
        href: arxiv('2609.12748'),
      },
      {
        authors: 'Naik (NIT Rourkela, Algen.AI), Saroj, Poudel, Samantray, Patel, Jain and Raj (Algen.AI)',
        title: 'Policy Placement in Autonomous Agent Architectures: A Matched Empirical Study of Proposal, Commit, and Detective Enforcement',
        where: 'Preprint, 2026',
        href: 'https://algen.ai/research/policy-placement-agent-architectures-preprint.pdf',
      },
      {
        authors: 'Basuli',
        title: 'A Fail-Closed Architecture for Secure and Dependable Tool-Using Agents',
        where: 'Preprint, November 2026',
      },
      {
        authors: 'Abusali',
        title: 'Synchronous Audit Writes Dominate Tail Latency of Tool-Call Gates Under Open-Loop Overload',
        where: 'Research Square preprint',
      },
    ],
    journal: {
      name: 'IEEE Access',
      volume: '14',
      firstPage: '168675',
      lastPage: '168700',
      doi: '10.1109/ACCESS.2026.3740448',
    },
    bibtex: `@article{khan2026stop,
  author  = {Khan, Sajjad},
  title   = {Stop Means Stop: Measuring and Repairing the Enforcement Gap
             in Agent-Framework Control Primitives},
  journal = {IEEE Access},
  volume  = {14},
  pages   = {168675--168700},
  year    = {2026},
  doi     = {10.1109/ACCESS.2026.3740448}
}`,
  },
  {
    slug: 'resume-means-resume',
    short: 'Resume Means Resume',
    title:
      'Resume Means Resume: A Machine-Checked Conformance Contract for Checkpoint, Interrupt, and Resume Semantics in Workflow Persistence Layers',
    status: 'preprint',
    statusText: 'Preprint',
    venue: 'arXiv, 2026',
    date: '2026/08',
    arxiv: '2608.03836',
    finding:
      'Agent frameworks save their state so a paused run can continue. Six checkable properties say what “continue” should mean, and no two of the five frameworks tested behave the same way.',
    points: [
      'States the Resume Contract: prefix continuation, effect exactly-once, fork determinism, checkpoint validity, consume-once and recovery determinism.',
      'Proves that a protocol with no branch discriminator cannot satisfy fork determinism and consume-once together, whether the responder is deterministic or randomized.',
      'Measures five frameworks across three backends with 47 deterministic probes and no LLM in the loop. Consume-once holds sequentially but fails under concurrent delivery, with saturation 1.0 in 36 of 40 cells and never below 0.933.',
      'Traces the LangGraph fork violation to a write-index guard in the source, then confirms it by intervention: changing the serve decision at that site flips the verdict.',
      'Ships the repair as Remit, a Rust core beneath the checkpointer interface with a Verus-verified recovery decision core. No end-to-end refinement to the compiled binary is claimed.',
    ],
    links: [
      { label: 'arXiv', href: arxiv('2608.03836') },
      { label: 'Code and artifact', href: repo('resume-contract') },
      { label: 'PyPI', href: 'https://pypi.org/project/remit-contract/' },
      { label: 'Zenodo archive', href: 'https://doi.org/10.5281/zenodo.23755585' },
    ],
    install: 'pip install remit-contract',
    citations: 15,
    selfCitations: 0,
    citedBy: [
      {
        authors: 'Har, Amouri and Bütün (Sakarya University, Abu Dhabi Polytechnic)',
        title:
          'Delivery Guarantees as a System Property: A Crash-Conformance Study of Transactional Outbox and Inbox Libraries for Microservices',
        where: 'Future Internet, vol. 19, no. 1, article 13, 2027',
        href: 'https://www.mdpi.com/1999-5903/19/1/13',
        note: 'Adopts its separation of the external-effect ledger from framework state.',
      },
      {
        authors: 'Zhou and Chandy (Caltech)',
        title: 'Testing Agent Updates Against Saved Checkpoints',
        where: 'AAAI 2027 Workshop on Trustworthy Evolution of AI Agents',
        href: arxiv('2612.25364'),
        note: 'Takes up checkpoint migration across versions, the case this paper leaves out of scope.',
        featured: { group: 'Caltech' },
      },
      {
        authors: 'Xia, Lu, Sejdinovic and Zhu (CSIRO Data61, Adelaide University, UNSW)',
        title: 'When Routine Operations Break Architectural Pattern Relationships in LLM Agent Harnesses',
        where: 'arXiv, November 2026',
        href: arxiv('2611.09088'),
        note: 'Cites the no-repeat rule as the property its completed-edit test checks.',
        featured: { group: 'CSIRO Data61' },
      },
      {
        authors: 'Sun, Zheng, Chen and Xiao (Johns Hopkins, Carnegie Mellon)',
        title: 'Copula',
        where: 'arXiv, December 2026',
        href: arxiv('2612.00629'),
        note: 'Cites it on frameworks that re-run completed work on resume.',
        featured: { group: 'Johns Hopkins and Carnegie Mellon' },
      },
      {
        authors: 'Jiang, Pan and Wu (South China Normal University)',
        title: 'Call-Level Revision Contracts for LLM-Authored Workflows',
        where: 'arXiv, November 2026',
        href: arxiv('2611.06967'),
        note: 'Cites it as the prior work that formalizes resume for a fixed program.',
      },
      {
        authors: 'Li and Dong (NIO, NTU Singapore)',
        title: 'Stop, Edit, and Resume without Replay',
        where: 'Self-hosted preprint',
        note: 'Its runtime meets the prefix-continuation and consume-once properties.',
      },
      {
        authors: 'Ayaou (INSA Strasbourg)',
        title: 'Repeated and Misapplied Human Approvals of Tool Calls: A Study of Twelve LLM Agent Frameworks',
        where: 'arXiv, December 2026',
        href: arxiv('2612.44732'),
        note: 'Describes the five-framework tests and the LangGraph repair, and calls the shared-store claim close to its own record of approved calls.',
      },
      {
        authors: 'Xu, Liu, Liu and Lu (Carnegie Mellon, San Francisco State)',
        title: 'Self-Induced Livelock in LLM Agent Harnesses',
        where: 'arXiv, December 2026',
        href: arxiv('2612.29384'),
      },
      {
        authors: 'Wu, Li, Jiang, Niu, Wang and Zhang',
        title: 'Safe to Resume? Breaking Execution Continuity of Agent Execution via Rollback',
        where: 'arXiv, August 2026',
        href: arxiv('2608.29381'),
      },
      {
        authors: 'Akewar and Ranjan (Florida International University)',
        title: 'RippleCP: Measuring Counterfactual Checkpoint Advantage in Coding Agents',
        where: 'arXiv, October 2026',
        href: arxiv('2610.09088'),
      },
      {
        authors: 'Le, Tran, Nguyen, Nguyen, Nguyen, Le, O’Sullivan and Nguyen',
        title: 'The Architectural Framework of Agentic AI 2.0',
        where: 'Preprints.org, October 2026',
        href: 'https://doi.org/10.20944/preprints202610.0802.v1',
      },
      {
        authors: 'M. Arslan',
        title: 'Janus: Evidence-Before-Effect Sagas and Offline-Verifiable Provenance for Agentic LLMs',
        where: 'arXiv, September 2026',
        href: arxiv('2609.38266'),
      },
      {
        authors: 'A. Bandlamudi',
        title: 'Provably Sound Replay, Crash Recovery, and Noninterference',
        where: 'Self-hosted preprint',
      },
      {
        authors: 'S. Das',
        title: 'Application-Revision Compatibility for Durable Checkpoints in Stateful Agent Workflows',
        where: 'ResearchGate preprint',
      },
      {
        authors: 'S. J. Thapa',
        title: 'When Conversations Cannot Resume',
        where: 'ResearchGate preprint',
      },
    ],
    bibtex: `@misc{khan2026resume,
  author        = {Khan, Sajjad},
  title         = {Resume Means Resume: A Machine-Checked Conformance Contract
                   for Checkpoint, Interrupt, and Resume Semantics
                   in Workflow Persistence Layers},
  year          = {2026},
  eprint        = {2608.03836},
  archivePrefix = {arXiv}
}`,
  },
  {
    slug: 's-bus',
    short: 'S-Bus',
    title: 'S-Bus: Automatic Read-Set Reconstruction for Multi-Agent LLM State Coordination',
    status: 'review',
    statusText: 'Under review',
    venue: 'arXiv, 2026',
    date: '2026/05',
    arxiv: '2605.17076',
    finding:
      'Agents that share state overwrite each other. S-Bus works out what each agent read from its HTTP traffic, then rejects stale writes, with no change to the agent’s SDK.',
    points: [
      'Introduces the DeliveryLog, a server-side log for each agent that reconstructs its read set from observed HTTP traffic. This makes optimistic concurrency control possible over shared LLM state.',
      'Verified in three tiers: TLAPS with 687 obligations and one retained TLA+ function-theory axiom, TLC over 20.8 million distinct states with zero violations, and Dafny with 9 lemmas and 0 errors.',
      'Matches PostgreSQL 17 SERIALIZABLE and Redis 7 WATCH/MULTI on safety: zero Type-I corruptions across 884,110 commit attempts, including 427,308 under active shared-shard contention.',
      'Tested with GPT-4o-mini, Haiku 4.5 and Gemini 2.5 Flash. The system is about 6,500 lines of safe Rust.',
      'The limits are measured too. The guarantee covers only reads that travel over HTTP, and within a single step those are 26.1% of all reads. S-Bus fits agents that each own their part of the state, and it is the wrong tool when they all write to one place.',
    ],
    links: [
      { label: 'arXiv', href: arxiv('2605.17076') },
      { label: 'Code', href: repo('sbus') },
      { label: 'Dataset', href: 'https://huggingface.co/datasets/sajjadanwar0/sbus-benchmarks' },
    ],
    citations: 9,
    selfCitations: 0,
    citedBy: [
      {
        authors: 'Lyu, Zhang, Wu, Wei and Chen (Shanghai Jiao Tong University)',
        title: 'CoAgent: Concurrency Control for Multi-Agent Systems',
        where: 'arXiv, June 2026',
        href: arxiv('2606.15376'),
      },
      {
        authors: 'Lyu, Zhang, Wu, Wei and Chen (Shanghai Jiao Tong University)',
        title: 'Notified Serializability: A Consistency Model for Concurrent LLM Agents',
        where: 'SCCP 2026, co-located with VLDB',
        href: 'https://sccp-workshop.github.io/sccp26/papers/sccp26-notified-serializability.pdf',
      },
      {
        authors: 'Wang (HKUST)',
        title: 'TOKI: A Bitemporal Operator Algebra for Contradiction Resolution in LLM-Agent Persistent Memory',
        where: 'arXiv, June 2026',
        href: arxiv('2606.06240'),
      },
      {
        authors: 'Peng and Wu (Purdue University, University of Maryland)',
        title: 'Stateful Governance for Concurrent Agentic Systems',
        where: 'arXiv, August 2026',
        href: arxiv('2608.02764'),
      },
      {
        authors: 'Goswami, Bharadwaj and Ghulyani (Nasiko Labs)',
        title: 'Agents Retrieve but Do Not Re-Derive: Coherence Costs Concentrate on Conclusion',
        where: 'NeurIPS 2026 Workshop on Resource-Aware Agentic AI',
        note: 'Names S-Bus among the systems that enforce coherence on every shared-memory entry.',
      },
      {
        authors: 'Fu et al. (Jilin University)',
        title: 'Towards Collaborative Intelligence',
        where: 'Survey, arXiv, December 2026',
        href: arxiv('2612.11426'),
      },
      {
        authors: 'He and Yu',
        title: 'When AI Agents Commit: Cognitive Serializability Across Data, Evidence, Policy, and Authority',
        where: 'arXiv, September 2026',
        href: arxiv('2609.20261'),
      },
      {
        authors: 'Trofimov and Novikov',
        title: 'When Tool Calls Succeed but Workflows Fail: Anomalies at the Agent–Tool Boundary',
        where: 'arXiv, September 2026',
        href: arxiv('2609.15397'),
      },
      {
        authors: 'Huang',
        title: 'ATM: CID-Brokered Pre-Write Admission for Multi-Agent Code Co-Synthesis',
        where: 'arXiv, July 2026',
        href: arxiv('2607.00041'),
      },
    ],
    bibtex: `@misc{khan2026sbus,
  author        = {Khan, Sajjad},
  title         = {S-Bus: Automatic Read-Set Reconstruction for
                   Multi-Agent LLM State Coordination},
  year          = {2026},
  eprint        = {2605.17076},
  archivePrefix = {arXiv}
}`,
  },
  {
    slug: 'token-budgets',
    short: 'Token Budgets',
    title:
      'Token Budgets: An Empirical Catalog of 63 LLM-Agent Budget-Overrun Incidents, with an Affine-Typed Rust Mitigation as a Case Study',
    status: 'preprint',
    statusText: 'Preprint',
    venue: 'arXiv, 2026',
    date: '2026/06',
    arxiv: '2606.04056',
    finding:
      'A catalog of 63 real cases where an LLM agent spent more than it was allowed to, and a small Rust crate that turns one class of those mistakes into compile errors.',
    points: [
      'Documents 63 confirmed production incidents across 21 sub-projects in 18 ecosystems from 2023 to 2026. Each is backed by a quoted GitHub issue and, where reported, a dollar loss.',
      'Two human raters coded the corpus independently. Agreement on the four-class scheme is Cohen’s κ = 0.837, with a 95% confidence interval of 0.745 to 0.919 and N = 113.',
      'Reports its eight-cluster mechanism partition as exploratory, because agreement there is moderate (κ = 0.44). It claims recurrence, not prevalence.',
      'The token-budgets crate is 1,180 lines of Rust with no unsafe code. Cloning a budget, spending it twice or using it after delegation does not compile. On single-agent workloads a correct runtime counter does equally well.',
    ],
    links: [
      { label: 'arXiv', href: arxiv('2606.04056') },
      { label: 'Code', href: repo('token-budgets') },
      { label: 'Dataset', href: 'https://huggingface.co/datasets/sajjadanwar0/token-budgets-catalog' },
    ],
    citations: 11,
    selfCitations: 0,
    citedBy: [
      {
        authors: 'Syed and Silaghi (Florida Institute of Technology)',
        title: 'Pollard: Governed Semantic Execution Trees for Framework-Independent AI Agent Control and Replay',
        where: 'IEEE ICTAI 2026, short paper',
        href: arxiv('2610.16145'),
      },
      {
        authors: 'S. Aghaee',
        title: 'A Session Is Not a Mandate: Safe Continuation for Agent Authorisation Across Policy Revisions',
        where: 'Security Standardisation Research, SSR 2026, Springer',
      },
      {
        authors: 'Dev et al. (529 Tech, UMass Amherst, Wisconsin-Stout, Albany)',
        title: 'When Local Guarantees Do Not Compose',
        where: 'arXiv, November 2026',
        href: arxiv('2611.39149'),
        note: 'Cites it for agents that together exceed a token budget.',
      },
      {
        authors: 'Zhang et al. (Chinese Academy of Sciences, Beihang, BUPT)',
        title: 'Persistent Billable State: Denial-of-Wallet Attacks and Defenses in Tool-Calling LLM Agents',
        where: 'arXiv, September 2026, revised December 2026',
        href: arxiv('2609.28585'),
        note: 'Cites it for documenting budget overruns.',
      },
      {
        authors: 'Zhu and Wang (Accentrust, Georgia Tech, UIUC)',
        title: 'Fault-Tolerant Budget Conservation in Distributed Multi-Agent Delegation',
        where: 'arXiv, October 2026',
        href: arxiv('2610.00349'),
      },
      {
        authors: 'Zhu and Wang (Accentrust, Georgia Tech, UIUC)',
        title: 'Authorization for Self-Modifying AI Agent Populations: Conserving Authority across Replacement, Forking, and Rollback',
        where: 'arXiv, October 2026',
        href: arxiv('2610.00347'),
      },
      {
        authors: 'M. Wang',
        title: 'Spawn Freely, Act Sparingly: Progressive Risk Vesting for Recursive LLM-Agent Trees',
        where: 'arXiv, September 2026',
        href: arxiv('2609.01035'),
      },
      {
        authors: 'Y. Nalla',
        title: 'Cost and Resource Governance for Autonomous AI Agent Fleets: A FinOps Reference Framework for Bursty, Stateful, Multi-Agent Workloads at Scale',
        where: 'Journal of Intelligent Decision Making and Information Science, vol. 3, no. 17s, 2026',
      },
      {
        authors: 'E. Allione',
        title: 'Portfolio Management Discipline for an LLM Risk Desk: The Bridge to AI Cost Management',
        where: 'aigamma.com, 2026',
      },
      {
        authors: 'A. Baby',
        title: 'Stateless Protocol, Stateful Problem',
        where: 'Preprints.org, December 2026',
        href: 'https://doi.org/10.20944/preprints202612.0061.v1',
      },
    ],
    bibtex: `@misc{khan2026tokenbudgets,
  author        = {Khan, Sajjad},
  title         = {Token Budgets: An Empirical Catalog of 63 LLM-Agent
                   Budget-Overrun Incidents, with an Affine-Typed Rust
                   Mitigation as a Case Study},
  year          = {2026},
  eprint        = {2606.04056},
  archivePrefix = {arXiv}
}`,
  },
  {
    slug: 'concurrency-anomalies',
    short: 'Concurrency Anomalies',
    title:
      'Verified Detection and Prevention of Concurrency Anomalies in Multi-Agent Large Language Model Systems',
    status: 'preprint',
    statusText: 'Preprint',
    venue: 'arXiv, 2026',
    date: '2026/06',
    arxiv: '2606.17182',
    finding:
      'Four ways that concurrent agents corrupt each other’s work, each shown by a model-checker counterexample, with Rust detectors proved sound and complete against the specification.',
    points: [
      'Formalizes four anomalies in TLA+: stale-generation, phantom-tool, causal-cascade and tool-effect reordering. They are organized as a consistency lattice from L0 to L4.',
      'Verus shows the Rust detectors are sound and complete against the TLA+ specifications. The detector and safety proofs use no assume statements and no added axioms. The refinement proofs rest on two axioms that the paper states.',
      'The pilot covers 1,800 instrumented sessions with gpt-4o and Claude Sonnet 4.5. L2 and L3 were also tried with live models from three families. The L3 run used a Python copy of the verified sequencer. L4 is verified as executable code but was not run live.',
    ],
    links: [
      { label: 'arXiv', href: arxiv('2606.17182') },
      { label: 'Code', href: repo('mac-consistency') },
    ],
    citations: 12,
    selfCitations: 1,
    citedBy: [
      {
        authors: 'Feng et al.',
        title: 'Graph Engineering in the Era of LLM Agents: From Individual Intelligence to System Intelligence',
        where: 'Survey, arXiv, August 2026',
        href: arxiv('2608.21156'),
        note: 'Indexes the work under state management for multi-agent systems.',
      },
      {
        authors: 'Yu, Wang, Wang, Lin, Zhao and Qin (HKUST(GZ), SUTD)',
        title: 'Beyond Corrected Memory: Execution Consistency in Multi-Agent Systems',
        where: 'arXiv, October 2026',
        href: arxiv('2610.08101'),
        note: 'Credits it with verifying a concurrency hierarchy under deterministic generation.',
      },
      {
        authors: 'Xu, Liu, Liu and Lu (Carnegie Mellon, San Francisco State)',
        title: 'Self-Induced Livelock in LLM Agent Harnesses',
        where: 'arXiv, December 2026',
        href: arxiv('2612.29384'),
      },
      {
        authors: 'Liu, Fang and Qian',
        title: 'When Agent Context Goes Stale: Incoherence in Volatile Agent Context',
        where: 'arXiv, October 2026',
        href: arxiv('2610.05281'),
      },
      {
        authors: 'Zhu, Yang, Ding and Qi',
        title: 'LeaseGuard: Incumbent-Preserving Admission Control for Privileged LLM Agents',
        where: 'arXiv, September 2026',
        href: arxiv('2609.24077'),
      },
      {
        authors: 'Trofimov and Novikov',
        title: 'When Tool Calls Succeed but Workflows Fail: Anomalies at the Agent–Tool Boundary',
        where: 'arXiv, September 2026',
        href: arxiv('2609.15397'),
      },
      {
        authors: 'Fu et al. (Jilin University)',
        title: 'Towards Collaborative Intelligence',
        where: 'Survey, arXiv, December 2026',
        href: arxiv('2612.11426'),
      },
      {
        authors: 'Al Mamun (University of Manchester)',
        title:
          'From Stop Requests to Safe Handoffs: Verifying the Action Boundary in Gwendolen Robot Teams',
        where: 'Zenodo preprint, November 2026',
        href: 'https://doi.org/10.5281/zenodo.24374367',
      },
    ],
    bibtex: `@misc{khan2026concurrency,
  author        = {Khan, Sajjad},
  title         = {Verified Detection and Prevention of Concurrency Anomalies
                   in Multi-Agent Large Language Model Systems},
  year          = {2026},
  eprint        = {2606.17182},
  archivePrefix = {arXiv}
}`,
  },
]

export const totalCitations = papers.reduce((sum, paper) => sum + paper.citations, 0)
export const independentCitations =
  totalCitations - papers.reduce((sum, paper) => sum + paper.selfCitations, 0)

/** The site hosts a copy of each paper at a fixed address, and a preview card for shared links. */
export const pdfPath = (paper: Paper) => `/papers/${paper.slug}.pdf`
export const cardPath = (paper: Paper) => `/cards/${paper.slug}.png`

export const withPdf = (paper: Paper): PaperLink[] => [
  { label: paper.status === 'published' ? 'Author’s version (PDF)' : 'Read PDF', href: pdfPath(paper) },
  ...paper.links,
]
