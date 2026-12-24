/** Run on 24 December 2026 with soundgate 0.1.4 and langgraph 1.3.6. The output is what it printed. */
export const soundgateExample = {
  install: 'pip install soundgate langgraph',
  versions: 'soundgate 0.1.4 and langgraph 1.3.6',
  code: `import operator
from typing import Annotated, TypedDict

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import START, StateGraph
from langgraph.types import interrupt
from soundgate import Gate

sent, gate = [], Gate()


class State(TypedDict):
    log: Annotated[list, operator.add]


def ask_human(state):
    interrupt("Refund the customer?")
    return {"log": ["refund approved"]}


def email_plain(state):
    sent.append("email")
    return {"log": ["email"]}


def email_gated(state):
    verdict = gate.submit("run-1", "email", needs_approval=True)
    if verdict.released:
        sent.append("email")
    return {"log": ["email " + str(verdict)]}


def run(email):
    sent.clear()
    graph = StateGraph(State)
    graph.add_node("ask_human", ask_human)
    graph.add_node("email", email)
    graph.add_edge(START, "ask_human")
    graph.add_edge(START, "email")
    app = graph.compile(checkpointer=InMemorySaver())
    app.invoke({"log": []}, {"configurable": {"thread_id": email.__name__}})
    return len(sent)


print("Emails sent while the human is still deciding")
print("  LangGraph alone:", run(email_plain))
print("  With soundgate: ", run(email_gated))

print("The human says no:", gate.decide("run-1", "email", approved=False))
print("The agent retries:", gate.submit("run-1", "email", needs_approval=True))`,
  output: `Emails sent while the human is still deciding
  LangGraph alone: 1
  With soundgate:  0
The human says no: refused_rejected
The agent retries: refused_rejected`,
}
