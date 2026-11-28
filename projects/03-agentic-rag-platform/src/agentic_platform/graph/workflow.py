from __future__ import annotations

from typing import Literal, TypedDict
from langgraph.checkpoint.memory import MemorySaver
from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, interrupt
from agentic_platform.tools.rag_tools import query_order_metrics, search_knowledge_base


class AgentPlatformState(TypedDict):
    tenant_id: str
    user_id: str
    query: str
    route: Literal["no_retrieval", "kb_rag", "sql_metrics", "refund_action"]
    context: str
    retries: int
    max_rewrites: int
    approved: bool
    answer: str


def build_agentic_platform_graph(checkpointer=None):
    """Build stateful LangGraph agent with routing, CRAG rewrite loop, and HITL gate."""
    saver = checkpointer or MemorySaver()

    def classify_route(state: AgentPlatformState) -> dict:
        ql = state["query"].lower()
        if any(w in ql for w in ("hello", "សួស្តី", "thanks")):
            return {"route": "no_retrieval"}
        if any(w in ql for w in ("approve refund", "issue refund", "submit refund")):
            return {"route": "refund_action"}
        if any(w in ql for w in ("metrics", "subscriptions", "count", "sum")):
            return {"route": "sql_metrics"}
        return {"route": "kb_rag"}

    def retrieve_kb(state: AgentPlatformState) -> dict:
        q = state["query"] if state["retries"] == 0 else "refund leave policy"
        ctx = search_knowledge_base.invoke({"query": q, "tenant_id": state["tenant_id"]})
        return {"context": ctx}

    def run_sql_tool(state: AgentPlatformState) -> dict:
        ctx = query_order_metrics.invoke({"quarter": "Q1-2026", "tenant_id": state["tenant_id"]})
        return {"context": ctx}

    def rewrite_query(state: AgentPlatformState) -> dict:
        return {"retries": state["retries"] + 1}

    def hitl_approval(state: AgentPlatformState) -> dict:
        decision = interrupt({"action": "issue_refund", "tenant_id": state["tenant_id"], "query": state["query"]})
        return {"approved": bool(decision)}

    def synthesize(state: AgentPlatformState) -> dict:
        route = state["route"]
        if route == "no_retrieval":
            return {"answer": "សួស្តី! តើខ្ញុំអាចជួយអ្វីបានខ្លះអំពីប្រព័ន្ធ RAG ឬគោលការណ៍ក្រុមហ៊ុន?"}
        if route == "refund_action":
            if state["approved"]:
                return {"answer": "REFUND_APPROVED: Ticket executed after human review."}
            return {"answer": "REFUND_REJECTED: Action cancelled by reviewer."}
        if not state["context"]:
            return {"answer": "ABSTAIN: No supporting tenant evidence found."}
        return {"answer": f"Grounded: {state['context']}"}

    def after_route(state: AgentPlatformState) -> str:
        if state["route"] == "no_retrieval":
            return "synthesize"
        if state["route"] == "sql_metrics":
            return "run_sql_tool"
        if state["route"] == "refund_action":
            return "hitl_approval"
        return "retrieve_kb"

    def after_retrieve(state: AgentPlatformState) -> str:
        if not state["context"] and state["retries"] < state["max_rewrites"]:
            return "rewrite_query"
        return "synthesize"

    g = StateGraph(AgentPlatformState)
    g.add_node("classify_route", classify_route)
    g.add_node("retrieve_kb", retrieve_kb)
    g.add_node("run_sql_tool", run_sql_tool)
    g.add_node("rewrite_query", rewrite_query)
    g.add_node("hitl_approval", hitl_approval)
    g.add_node("synthesize", synthesize)

    g.add_edge(START, "classify_route")
    g.add_conditional_edges(
        "classify_route",
        after_route,
        {
            "synthesize": "synthesize",
            "run_sql_tool": "run_sql_tool",
            "hitl_approval": "hitl_approval",
            "retrieve_kb": "retrieve_kb",
        },
    )
    g.add_conditional_edges(
        "retrieve_kb",
        after_retrieve,
        {"rewrite_query": "rewrite_query", "synthesize": "synthesize"},
    )
    g.add_edge("rewrite_query", "retrieve_kb")
    g.add_edge("run_sql_tool", "synthesize")
    g.add_edge("hitl_approval", "synthesize")
    g.add_edge("synthesize", END)
    return g.compile(checkpointer=saver)
