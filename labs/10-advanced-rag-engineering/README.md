# Lab 10: Advanced RAG Engineering

## Learning Objectives
- Apply conditional query rewriting and proprietary ID guards against HyDE hallucination.
- Resolve and deduplicate parent sections from child chunk hits.
- Enforce read-only `SELECT`-only SQL table allowlists for structured routing.

## Prerequisites
- Lab 09, Python 3.12+, `uv`

## Dependencies
- `pydantic>=2.7`, `pytest>=8.0`

## Execution Commands
```bash
uv sync --python 3.12
uv run pytest -v
```

## Expected Results
- Parent chunks deduplicate accurately; SQL mutations (`DROP`, non-allowlisted tables) are blocked.

## Troubleshooting
- In production PostgreSQL Text-to-SQL, pair `sqlglot` AST checks with a `SELECT`-only DB role and RLS.
