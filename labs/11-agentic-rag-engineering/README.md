# Lab 11: Agentic RAG Engineering

## Learning Objectives
- Build a LangGraph `StateGraph` implementing Corrective RAG (CRAG) with `max_rewrites`.
- Enforce iterative Multi-Hop guardrails (`max_hops`, `seen_queries`, stagnation detection).
- Isolate user-scoped episodic memory and pause/resume LangGraph Human-in-the-Loop (`interrupt`).

## Prerequisites
- Lab 10, Python 3.12+, `uv`

## Dependencies
- `langgraph>=0.2`, `langchain-core>=0.3`, `pydantic>=2.7`, `pytest>=8.0`

## Execution Commands
```bash
uv sync --python 3.12
uv run pytest -v
```

## Expected Results
- LangGraph CRAG recovers from poor initial retrieval; HITL graph pauses on `interrupt()` and resumes cleanly via `Command(resume=...)`.

## Troubleshooting
- Use `PostgresSaver` instead of `MemorySaver` in multi-worker production deployments.
