from __future__ import annotations

from typing import Literal, TypedDict
from langgraph.checkpoint.memory import MemorySaver
from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, interrupt


class CRAGState(TypedDict):
    query: str
    rewritten_query: str
    docs: list[str]
    grade: Literal["CORRECT", "INCORRECT"]
    retries: int
    max_rewrites: int
    answer: str


def build_crag_graph(kb: dict[str, str]):
    def retrieve_node(state: CRAGState) -> dict:
        q = (state.get("rewritten_query") or state["query"]).lower()
        if "refund" in q and state["retries"] > 0:
            return {"docs": [kb["refund_guide"]]}
        return {"docs": [kb["policy_shipping"]]}

    def grade_node(state: CRAGState) -> dict:
        q_terms = {w for w in (state.get("rewritten_query") or state["query"]).lower().split() if len(w) >= 4}
        hit = any(any(t in d.lower() for t in q_terms) for d in state["docs"])
        return {"grade": "CORRECT" if hit else "INCORRECT"}

    def rewrite_node(state: CRAGState) -> dict:
        return {"rewritten_query": "refund requests receipt", "retries": state["retries"] + 1}

    def generate_node(state: CRAGState) -> dict:
        if state["grade"] == "INCORRECT":
            return {"answer": "ABSTAIN"}
        return {"answer": state["docs"][0]}

    def route(state: CRAGState) -> Literal["rewrite", "generate"]:
        if state["grade"] == "INCORRECT" and state["retries"] < state["max_rewrites"]:
            return "rewrite"
        return "generate"

    builder = StateGraph(CRAGState)
    builder.add_node("retrieve", retrieve_node)
    builder.add_node("grade", grade_node)
    builder.add_node("rewrite", rewrite_node)
    builder.add_node("generate", generate_node)
    builder.add_edge(START, "retrieve")
    builder.add_edge("retrieve", "grade")
    builder.add_conditional_edges("grade", route, {"rewrite": "rewrite", "generate": "generate"})
    builder.add_edge("rewrite", "retrieve")
    builder.add_edge("generate", END)
    return builder.compile()


class HITLState(TypedDict):
    draft: str
    approved: bool


def build_hitl_graph():
    def gate_node(state: HITLState) -> dict:
        ok = interrupt({"draft": state["draft"]})
        return {"approved": bool(ok)}

    builder = StateGraph(HITLState)
    builder.add_node("gate", gate_node)
    builder.add_edge(START, "gate")
    builder.add_edge("gate", END)
    return builder.compile(checkpointer=MemorySaver())
