# Lab 03: Database & Storage Engineering

## Learning Objectives
- Define SQLAlchemy 2.x relational models for RAG documents, versions, and chunks.
- Build parameterized PostgreSQL + `pgvector` SQL statements with `published_version_id` isolation.
- Enforce deterministic S3/MinIO object key generation and SQLite local integration tests.

## Prerequisites
- Lab 02, Python 3.12+, `uv`

## Dependencies
- `sqlalchemy>=2.0`, `pydantic>=2.7`, `pytest>=8.0`

## Execution Commands
```bash
uv sync --python 3.12
uv run pytest -v
```

## Expected Results
- Transactional SQLite/SQLAlchemy 2.x test confirms CASCADE deletes and published-version isolation.

## Troubleshooting
- Always pass vectors and `tenant_id` via bound SQL parameters (`:param`), never string formatting.
