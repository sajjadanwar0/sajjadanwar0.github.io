/** Each direction starts from an open problem stated in the limitations or future work of a paper. */
export const directions = [
  {
    title: 'Proofs that reach the running program',
    now: 'SoundGate and Remit have verified models, and Remit’s recovery decision is itself verified code. For the rest, testing connects the model to the program. No proof does.',
    next: 'I want to close that gap with a refinement proof from the model down to the Rust code, including its concurrent and async parts. The same gap is open for the replicated version of SoundGate, where the consensus layer is tested but not verified.',
    papers: ['stop-means-stop', 'resume-means-resume'],
  },
  {
    title: 'Guarantees for agents that are not deterministic',
    now: 'My detectors are exact only when the same inputs give the same output, and language models do not behave that way. In deployed agents, correcting what the agent had read changed its decision between 0% and 100% of the time, depending on its role.',
    next: 'I want a probabilistic form of these guarantees that a proof tool can check. How likely is a stale read to change what the agent does? How sure can we be after a limited number of runs?',
    papers: ['concurrency-anomalies'],
  },
  {
    title: 'Agents that write to the same state',
    now: 'S-Bus works when each agent owns its part of the shared state. When every agent writes to one place, it keeps all the contributions, including the ones that contradict each other. It also cannot see reads that never travel over HTTP.',
    next: 'I want a protocol that chooses between rejecting a write and merging it, based on how the state is used. I also want ways to observe the reads that are hidden today.',
    papers: ['s-bus'],
  },
  {
    title: 'Evidence from real deployments',
    now: 'My papers show that these failures are real and repeatable. They do not show how often they happen in production, and each paper says so.',
    next: 'I want to instrument deployed agent systems and measure how often control fails, what triggers it, and what it costs. That would tell us which guarantees matter most.',
    papers: ['stop-means-stop', 'token-budgets'],
  },
]
