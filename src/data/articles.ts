import { doubleApprovalExample, soundgateExample } from './examples'

/** A string is a paragraph. Every number comes from the paper named in `paper`, or from the code shown. */
export type Block =
  | string
  | { heading: string }
  | { list: string[] }
  | { copy: string; name: string }
  | { output: string }
  | { code: string; file: string }

export type Article = {
  slug: string
  title: string
  summary: string
  /** ISO date, newest first in the list. */
  date: string
  /** Slug of the paper it is based on. */
  paper: string
  body: Block[]
}

export const articles: Article[] = [
  {
    slug: 'the-agent-sent-the-email-anyway',
    title: 'I told an AI agent to stop. It sent the email anyway.',
    summary: 'Approval buttons in agent frameworks pause one step. The step beside it keeps running.',
    date: '2026-12-25',
    paper: 'stop-means-stop',
    body: [
      'An AI agent wants to do two things for a customer: refund an order and send an email. The refund needs approval, so the framework pauses and asks a person. The person says no. By then, the email has already gone out.',
      'You can watch this happen on your own computer. The script below uses LangGraph. One step asks for approval, and another call in the same step sends an email. It needs no API key.',
      { copy: soundgateExample.install, name: 'install command' },
      { code: soundgateExample.code, file: 'try_soundgate.py' },
      `With ${soundgateExample.versions}, it prints:`,
      { output: soundgateExample.output },
      { heading: 'Why it happens' },
      'Agent frameworks run independent actions at the same time, because that is faster. When one action asks for approval, the framework pauses that action only. The others in the same step carry on.',
      'The name of the feature suggests something else. A pause sounds like everything stops. If you click “reject”, you expect that nothing happened.',
      { heading: 'How often it happens' },
      'I tested six open-source frameworks. Five of them can pause for approval before an action runs. All five let the neighboring action through.',
      'Then I ran LangGraph with four live models, 300 runs each. In 215 of the 1,200 runs, an action went through while the approval was still pending. GPT-4o did it in 133 of its 300 runs. DeepSeek never did, because in these runs it never asked for two such actions together. Whenever a model did ask for both, the action went through every time.',
      'This is not an everyday failure. In ordinary benchmark conversations, models mostly take one consequential action at a time, and the problem stays hidden. It appears when a task needs two such actions, or when someone plants an instruction. I also gave four models a support ticket with a hidden request for a refund. In all 121 runs that took the bait, the action went through before anyone could say no.',
      { heading: 'What you can do' },
      {
        list: [
          'Put consequential actions after the approval step, never beside it.',
          'Look at the real effect when you test: the sent mail, the payment record. The framework’s own state can look fine.',
          'If you need a guarantee, check the action outside the framework, at the point where it takes effect.',
        ],
      },
      'The third option is what I built. SoundGate holds every action until a person has decided, and a rejected action stays rejected even if the agent tries again. In 1,200 live runs with the gate, nothing got through. It has one clear limit: it protects only the actions that you send through it.',
    ],
  },
  {
    slug: 'one-approval-two-charges',
    title: 'One approval, two charges',
    summary: 'If two processes deliver the same approval to a paused agent, both of them can act on it.',
    date: '2026-12-25',
    paper: 'resume-means-resume',
    body: [
      'A paused agent waits for a person to approve a payment. The person approves once. The approval reaches the system twice, perhaps because a webhook was retried or two workers picked up the same message. How many times is the card charged?',
      'It should be once. On LangGraph, with its state saved to a database, it can be twice. This script starts one agent, gives one approval, and lets two processes deliver it at the same moment.',
      { copy: doubleApprovalExample.install, name: 'install command' },
      { code: doubleApprovalExample.code, file: 'try_double_approval.py' },
      `I ran it six times with ${doubleApprovalExample.versions}. It printed the same thing every time:`,
      { output: doubleApprovalExample.output },
      'With four processes, the card was charged four times.',
      { heading: 'Why it happens' },
      'The framework reads the pending approval, runs the step, and saves the approval as used when the step ends. In between, the approval still looks unused. Anyone who arrives in that gap can use it too.',
      'The gap lasts as long as the step does. If the step waits half a second for a payment provider, the gap is half a second. If it waits for a model to answer, the gap is as long as the answer takes.',
      'The hard part is that nothing looks wrong. There is no error, and the saved state shows one finished run. Only the payment provider knows that it was charged twice.',
      { heading: 'What I measured' },
      'In my paper I tested LangGraph 1.2.9 with two databases, SQLite and PostgreSQL. Two processes duplicated the action in 10 of 10 runs on each one. With up to 16 processes, nearly every one of them acted. It also happened with the two processes on different machines.',
      'If the second approval arrives after the step has finished, it is ignored, as it should be. That is why a simple test does not find the problem.',
      { heading: 'What you can do' },
      {
        list: [
          'Send an idempotency key with every payment, so the provider can refuse the second one.',
          'Before you resume, claim the approval in your own database with a unique key. Only the process that wins the claim should continue.',
          'Test with two processes at the same moment, and count the real effects.',
        ],
      },
      'The remit-contract package has an optional gate that makes this claim for LangGraph. One process continues, and the others are refused before any step runs.',
    ],
  },
  {
    slug: 'what-runaway-ai-bills-have-in-common',
    title: 'What 63 runaway AI bills have in common',
    summary: 'I collected 63 confirmed cases of agents spending more than they should. Few of the causes are exotic.',
    date: '2026-12-25',
    paper: 'token-budgets',
    body: [
      'One Claude Code user spent $235 in four days because the agent was stuck in a loop. Another person reported about €2,000 in unintended spending. Both cases are in public GitHub issues, and I found many more like them.',
      'I collected 63 confirmed cases from 2023 to 2026, in 21 agent projects, including LangChain, CrewAI and AutoGen. I also kept 47 supporting entries, such as maintainers confirming that a spending limit does not exist.',
      { heading: 'Where the money goes' },
      'The largest group is retry loops, with 27 of the 110 entries. A call fails, the agent tries again, and nobody has told it when to give up. The next group, with 22, is cost that is hidden or reported wrongly. After that come context and storage that keep growing.',
      'Two people sorted the entries into these groups, and they agreed only moderately. Trust the order more than the exact counts.',
      { heading: 'The fix comes after the bill' },
      'Maintainers often fix these bugs fast, some of them on the day they were reported. But a bug can be fixed only after someone reports it. In the whole collection, I found no case where an overrun was stopped before at least one user had paid for it.',
      { heading: 'What works' },
      'For a single agent, the answer is simple. Before each call, estimate its cost, and refuse the call if it would pass the limit. A four-line counter in Python did this in my tests and never went over in 30 runs. My Rust library did no better there.',
      'It gets harder when agents share one budget. If several agents check the balance at the same moment, they can all see enough money and all spend it. An unprotected version of this went over the limit in 30 of 30 runs. A version with a proper lock went over in none.',
      {
        list: [
          'Set a hard limit at your model provider first. It is the outer wall.',
          'Check the cost before each call, not after it.',
          'If agents share a budget, reserve the money under a lock before you spend it.',
          'Give every retry loop a maximum.',
        ],
      },
      'One warning: reasoning models can bill for hidden tokens that your own estimate does not cover. For those, rely on the limit at the provider.',
      'My Rust crate, token-budgets, makes some of these mistakes impossible to compile, such as spending the same budget twice. It is useful when many agents share money. If you have one agent, start with the four-line counter.',
    ],
  },
]

export const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
