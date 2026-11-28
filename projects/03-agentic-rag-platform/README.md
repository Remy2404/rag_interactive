# Project 3: Agentic RAG Platform

Production Agentic RAG Platform built on **LangChain Tools**, **LangGraph Stateful Workflows**, **Conditional Retrieval (CRAG)**, **Persistent Checkpointing**, **Human-in-the-Loop (HITL) Approval**, and **OpenTelemetry + Prometheus Observability**.

## Quickstart
```bash
cp .env.example .env
uv sync --python 3.12
uv run pytest -v
```
