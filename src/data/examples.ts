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

/** Run on 25 December 2026 with langgraph 1.3.6 and langgraph-checkpoint-sqlite 3.2.0: two charges in all six runs. */
export const doubleApprovalExample = {
  install: 'pip install langgraph langgraph-checkpoint-sqlite',
  versions: 'langgraph 1.3.6',
  code: `import os
import sys
import tempfile
import time
from multiprocessing import Barrier, Process
from typing import TypedDict

from langgraph.checkpoint.sqlite import SqliteSaver
from langgraph.graph import START, StateGraph
from langgraph.types import Command, interrupt

FOLDER = tempfile.mkdtemp()
DATABASE = os.path.join(FOLDER, "runs.db")
CHARGES = os.path.join(FOLDER, "charges.txt")
CONFIG = {"configurable": {"thread_id": "order-1"}}


class State(TypedDict):
    paid: bool


def charge_card(state):
    interrupt("Charge the card?")
    time.sleep(0.5)  # the payment provider takes a moment
    with open(CHARGES, "a") as log:
        log.write("charged\\n")
    return {"paid": True}


def app(saver):
    graph = StateGraph(State)
    graph.add_node("charge_card", charge_card)
    graph.add_edge(START, "charge_card")
    return graph.compile(checkpointer=saver)


def approve(start):
    with SqliteSaver.from_conn_string(DATABASE) as saver:
        start.wait()
        app(saver).invoke(Command(resume=True), CONFIG)


if __name__ == "__main__":
    workers = int(sys.argv[1]) if len(sys.argv) > 1 else 2
    with SqliteSaver.from_conn_string(DATABASE) as saver:
        app(saver).invoke({"paid": False}, CONFIG)
    start = Barrier(workers)
    group = [Process(target=approve, args=(start,)) for _ in range(workers)]
    for worker in group:
        worker.start()
    for worker in group:
        worker.join()
    print("Approvals given by the human: 1")
    print("Processes that delivered it: ", workers)
    print("Times the card was charged:  ", len(open(CHARGES).readlines()))`,
  output: `Approvals given by the human: 1
Processes that delivered it:  2
Times the card was charged:   2`,
}
