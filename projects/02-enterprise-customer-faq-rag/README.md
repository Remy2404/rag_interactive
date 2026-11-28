# Project 2: Enterprise Customer FAQ RAG

Full-Stack bilingual (Khmer + English) Enterprise FAQ RAG platform featuring:
- **FastAPI Backend**: Auth & RBAC (`viewer`/`editor`/`admin`), Knowledge Base Draft-to-Publish Versioning + Atomic Rollback, Hybrid Retrieval + Cross-Encoder Reranking, Chat Sessions/History, Feedback & Knowledge Gaps Analytics, Prometheus `/metrics` & OpenTelemetry Spans, and Ragas-compatible Eval Gate.
- **Next.js Frontend**: TypeScript, Tailwind CSS, Zod Contracts, TanStack Query, React Hook Form, SSE Streaming Chat Widget with Citations Drawer, and Admin KB Console.
- **Infra**: Docker Compose (`nginx`, `api`, `postgres` with `pgvector:pg17`, `redis`, `minio`) + Alembic migrations.

## Verification Commands
```bash
cd backend
uv sync --python 3.12
uv run pytest -v
```
