from __future__ import annotations

from typing import Literal, TypedDict


class CRAGState(TypedDict):
    query: str
    rewritten_query: str
    docs: list[str]
    grade: Literal["CORRECT", "INCORRECT"]
    retries: int
    max_rewrites: int
    answer: str


def build_crag_graph():
    """Compile a LangGraph StateGraph with retrieve -> grade -> conditional(rewrite|generate)."""
    raise NotImplementedError("Build and compile LangGraph CRAG StateGraph")
