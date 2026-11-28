# Project 1: Document Intelligence RAG

Production-oriented Document Intelligence pipeline supporting **Khmer & English** PDFs, Markdown, and tables with **Docling + HybridChunker**, **Sentence Transformers (`BAAI/bge-m3`)**, **PostgreSQL + `pgvector` (`halfvec`)**, and **Verified Inline Citations**.

## Architecture
- `src/doc_intel/integrations/docling_parser.py` — Docling DocumentConverter + HybridChunker adapter (with clean protocol fallback).
- `src/doc_intel/integrations/embedder.py` — SentenceTransformer wrapper (`BAAI/bge-m3`) + normalized embeddings.
- `src/doc_intel/repositories/chunk_repo.py` — SQLAlchemy 2.x repository + `pgvector` schema & tenant-scoped search.
- `src/doc_intel/services/rag_service.py` — Ingestion SHA-256 idempotency, retrieval threshold gate, XML escaping & citation verifier.

## Quickstart
```bash
cp .env.example .env
docker compose up -d postgres
uv sync --python 3.12
uv run pytest -v
```
