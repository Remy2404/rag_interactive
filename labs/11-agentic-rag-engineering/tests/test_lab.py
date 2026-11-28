import json
from pathlib import Path
from langgraph.types import Command
from solution import build_crag_graph, build_hitl_graph


def test_langgraph_crag_rewrites_once_and_recovers() -> None:
    kb = json.loads((Path(__file__).resolve().parent.parent / "data" / "agent_kb.json").read_text(encoding="utf-8"))["docs"]
    graph = build_crag_graph(kb)
    res = graph.invoke(
        {"query": "refund", "rewritten_query": "", "docs": [], "grade": "INCORRECT", "retries": 0, "max_rewrites": 2, "answer": ""}
    )
    assert res["retries"] == 1
    assert res["grade"] == "CORRECT"
    assert "14 days" in res["answer"]


def test_langgraph_hitl_interrupt_and_resume() -> None:
    graph = build_hitl_graph()
    cfg = {"configurable": {"thread_id": "hitl-lab-11"}}
    paused = graph.invoke({"draft": "Update FAQ v2", "approved": False}, config=cfg)
    assert "__interrupt__" in paused
    done = graph.invoke(Command(resume=True), config=cfg)
    assert done["approved"] is True
