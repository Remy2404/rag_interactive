# RAG Academy v2.0 — Curriculum Migration Map & Inventory

This document records the complete old-to-new migration from **RAG Academy v1.0 (12 Modules / 50 Lessons)** to **RAG Academy v2.0 (15 Core Engineering Modules + Appendices / 71 Lessons)**, plus **15 Runnable Labs (`labs/`)** and **3 Portfolio Projects (`projects/`)**.

All legacy URLs remain active via Next.js server redirects in `lib/learning/redirects.ts` and `app/docs/[[...slug]]/page.tsx`, and legacy `localStorage` progress IDs are automatically resolved in `lib/learning/progress.ts`.

## Module-Level Migration

| v1.0 Module | v2.0 Destination | Notes |
|---|---|---|
| `01-ai-fundamentals` | `01-ai-llm-rag-fundamentals` | Expanded with OpenRouter, Pydantic grounding, and Lab 01 |
| `02-mathematics` | `06-embedding-engineering` + `appendices` | Practical cosine/metric engineering stays in Core Module 06; vector proofs & PCA/UMAP moved to `appendices/` |
| `03-embedding-engineering` | `06-embedding-engineering` + `08-retrieval-reranking` | Bi-Encoder vs Cross-Encoder moved to Module 08; embedding models stay in Module 06 |
| `04-document-engineering` | `04-document-engineering` + `05-chunking-engineering` | Document parsing (Docling) in Module 04; Chunking (HybridChunker) promoted to dedicated Module 05 |
| `05-vector-databases` | `07-vector-database-search` + `08-retrieval-reranking` | Vector DB & HNSW/pgvector in Module 07; BM25 lexical retrieval moved to Module 08 |
| `06-basic-rag` | `09-rag-pipeline-engineering` | Upgraded to LangChain + OpenRouter + pgvector + FastAPI SSE |
| `07-advanced-rag` | `08-retrieval-reranking` + `10-advanced-rag-engineering` | Hybrid RRF & Cross-Encoder Reranking moved to Module 08; HyDE, Compression, GraphRAG & frameworks in Module 10 |
| `08-agentic-rag` | `11-agentic-rag-engineering` | Upgraded to LangChain agents + LangGraph stateful workflows + HITL |
| `09-rag-evaluation` | `12-rag-evaluation-testing` | Upgraded to Ragas + LangSmith + Pytest CI gates |
| `10-production-rag` | `14-production-rag-engineering` | Upgraded with Redis, OpenTelemetry, Prometheus, Grafana, Docker & Nginx |
| `11-enterprise-capstone` | `15-enterprise-rag-capstone` | Aligned with the 3 Portfolio Projects and Enterprise FAQ RAG architecture |
| `12-advanced-ai-specialization` | `appendices` | Moved to Optional Appendices & Specialization Tracks |
| *New* | `02-python-backend-engineering` | Python 3.12+, `uv`, Pydantic v2, FastAPI, Async HTTPX + OpenRouter, Pytest |
| *New* | `03-database-storage-engineering` | PostgreSQL, SQLAlchemy 2.x, Alembic + pgvector, Redis + Celery, MinIO/S3 |
| *New* | `13-fullstack-rag-engineering` | Next.js, React, TS, Tailwind, shadcn/ui, TanStack Query, RHF + Zod, RBAC Admin UI |

## Complete Lesson-Level Migration Map (50 Legacy Lessons)

| # | Legacy Path (`/docs/...`) | v2.0 Path (`/docs/...`) | Disposition |
|---|---|---|---|
| 1 | `foundations/embeddings-and-cosine-similarity` | `06-embedding-engineering/embeddings-and-cosine-similarity` | Redirected |
| 2 | `01-ai-fundamentals/how-llms-work` | `01-ai-llm-rag-fundamentals/how-llms-work` | Migrated & Upgraded |
| 3 | `01-ai-fundamentals/tokenization-and-context-limits` | `01-ai-llm-rag-fundamentals/tokenization-and-context-limits` | Migrated & Upgraded |
| 4 | `01-ai-fundamentals/prompting-and-hallucinations` | `01-ai-llm-rag-fundamentals/prompting-and-hallucinations` | Migrated & Upgraded |
| 5 | `01-ai-fundamentals/why-rag-exists` | `01-ai-llm-rag-fundamentals/why-rag-exists` | Migrated & Upgraded |
| 6 | `02-mathematics/vectors-and-linear-algebra` | `appendices/vectors-and-linear-algebra` | Moved to Appendix |
| 7 | `02-mathematics/embeddings-and-cosine-similarity` | `06-embedding-engineering/embeddings-and-cosine-similarity` | Migrated & Upgraded |
| 8 | `02-mathematics/similarity-metrics-and-normalization` | `06-embedding-engineering/similarity-metrics-and-normalization` | Migrated & Upgraded |
| 9 | `02-mathematics/dimensionality-reduction-and-projection` | `appendices/dimensionality-reduction-and-projection` | Moved to Appendix |
| 10 | `03-embedding-engineering/bi-encoders-vs-cross-encoders` | `08-retrieval-reranking/bi-encoders-vs-cross-encoders` | Migrated & Upgraded |
| 11 | `03-embedding-engineering/multilingual-and-khmer-embeddings` | `06-embedding-engineering/multilingual-and-khmer-embeddings` | Migrated & Upgraded |
| 12 | `03-embedding-engineering/sparse-and-late-interaction-embeddings` | `06-embedding-engineering/sparse-and-late-interaction-embeddings` | Migrated & Upgraded |
| 13 | `03-embedding-engineering/fine-tuning-and-matryoshka-embeddings` | `06-embedding-engineering/fine-tuning-and-matryoshka-embeddings` | Migrated & Upgraded |
| 14 | `04-document-engineering/document-parsing-and-ocr` | `04-document-engineering/docling-parsing-and-ocr` | Migrated & Upgraded |
| 15 | `04-document-engineering/chunking-strategies-and-overlap` | `05-chunking-engineering/chunking-strategies-and-overlap` | Migrated & Upgraded |
| 16 | `04-document-engineering/metadata-extraction-and-enrichment` | `04-document-engineering/metadata-extraction-and-enrichment` | Upgraded in Place |
| 17 | `04-document-engineering/incremental-ingestion-pipelines` | `04-document-engineering/incremental-ingestion-pipelines` | Upgraded in Place |
| 18 | `05-vector-databases/bm25-and-lexical-retrieval` | `08-retrieval-reranking/bm25-and-lexical-retrieval` | Migrated & Upgraded |
| 19 | `05-vector-databases/ann-algorithms-hnsw-ivf` | `07-vector-database-search/ann-algorithms-hnsw-ivf` | Migrated & Upgraded |
| 20 | `05-vector-databases/metadata-filtering-and-hybrid-storage` | `07-vector-database-search/metadata-filtering-and-hybrid-storage` | Migrated & Upgraded |
| 21 | `05-vector-databases/pgvector-qdrant-and-vector-stores` | `07-vector-database-search/pgvector-qdrant-and-vector-stores` | Migrated & Upgraded |
| 22 | `06-basic-rag/end-to-end-rag-pipeline` | `09-rag-pipeline-engineering/end-to-end-rag-pipeline` | Migrated & Upgraded |
| 23 | `06-basic-rag/prompt-augmentation-and-citations` | `09-rag-pipeline-engineering/prompt-augmentation-and-citations` | Migrated & Upgraded |
| 24 | `06-basic-rag/streaming-and-error-handling` | `09-rag-pipeline-engineering/streaming-and-error-handling` | Migrated & Upgraded |
| 25 | `06-basic-rag/naive-rag-failure-modes` | `09-rag-pipeline-engineering/naive-rag-failure-modes` | Migrated & Upgraded |
| 26 | `07-advanced-rag/query-rewriting-and-hyde` | `10-advanced-rag-engineering/query-rewriting-and-hyde` | Migrated & Upgraded |
| 27 | `07-advanced-rag/hybrid-search-and-rrf` | `08-retrieval-reranking/hybrid-search-and-rrf` | Migrated & Upgraded |
| 28 | `07-advanced-rag/reranking-and-context-compression` | `08-retrieval-reranking/reranking-and-context-compression` | Migrated & Upgraded |
| 29 | `07-advanced-rag/graph-rag-and-structured-retrieval` | `10-advanced-rag-engineering/graph-rag-and-structured-retrieval` | Migrated & Upgraded |
| 30 | `08-agentic-rag/query-routing-and-intent-classification` | `11-agentic-rag-engineering/query-routing-and-intent-classification` | Migrated & Upgraded |
| 31 | `08-agentic-rag/self-rag-and-crag` | `11-agentic-rag-engineering/self-rag-and-crag` | Migrated & Upgraded |
| 32 | `08-agentic-rag/multi-step-iterative-retrieval` | `11-agentic-rag-engineering/multi-step-iterative-retrieval` | Migrated & Upgraded |
| 33 | `08-agentic-rag/memory-and-multi-agent-rag` | `11-agentic-rag-engineering/memory-and-multi-agent-rag` | Migrated & Upgraded |
| 34 | `09-rag-evaluation/retrieval-metrics-recall-mrr-ndcg` | `12-rag-evaluation-testing/retrieval-metrics-recall-mrr-ndcg` | Migrated & Upgraded |
| 35 | `09-rag-evaluation/generation-faithfulness-and-relevance` | `12-rag-evaluation-testing/generation-faithfulness-and-relevance` | Migrated & Upgraded |
| 36 | `09-rag-evaluation/golden-datasets-and-synthetic-eval` | `12-rag-evaluation-testing/golden-datasets-and-synthetic-eval` | Migrated & Upgraded |
| 37 | `09-rag-evaluation/ci-regression-testing-for-rag` | `12-rag-evaluation-testing/ci-regression-testing-for-rag` | Migrated & Upgraded |
| 38 | `10-production-rag/latency-caching-and-cost-optimization` | `14-production-rag-engineering/latency-caching-and-cost-optimization` | Migrated & Upgraded |
| 39 | `10-production-rag/security-pii-and-acl-filtering` | `14-production-rag-engineering/security-pii-and-acl-filtering` | Migrated & Upgraded |
| 40 | `10-production-rag/observability-tracing-and-feedback` | `14-production-rag-engineering/observability-tracing-and-feedback` | Migrated & Upgraded |
| 41 | `10-production-rag/scaling-index-updates-and-slas` | `14-production-rag-engineering/scaling-index-updates-and-slas` | Migrated & Upgraded |
| 42 | `10-production-rag/end-to-end-rag-system-architecture` | `14-production-rag-engineering/end-to-end-rag-system-architecture` | Migrated & Upgraded |
| 43 | `11-enterprise-capstone/capstone-architecture-and-spec` | `15-enterprise-rag-capstone/capstone-architecture-and-spec` | Migrated & Upgraded |
| 44 | `11-enterprise-capstone/capstone-ingestion-and-acl-index` | `15-enterprise-rag-capstone/capstone-ingestion-and-acl-index` | Migrated & Upgraded |
| 45 | `11-enterprise-capstone/capstone-hybrid-rerank-and-eval` | `15-enterprise-rag-capstone/capstone-hybrid-rerank-and-eval` | Migrated & Upgraded |
| 46 | `11-enterprise-capstone/capstone-deployment-and-review` | `15-enterprise-rag-capstone/capstone-deployment-and-review` | Migrated & Upgraded |
| 47 | `11-enterprise-capstone/enterprise-rag-project-structure` | `15-enterprise-rag-capstone/enterprise-rag-project-structure` | Migrated & Upgraded |
| 48 | `12-advanced-ai-specialization/multimodal-rag-images-and-tables` | `appendices/multimodal-rag-images-and-tables` | Moved to Appendix |
| 49 | `12-advanced-ai-specialization/fine-tuning-generators-for-rag` | `appendices/fine-tuning-generators-for-rag` | Moved to Appendix |
| 50 | `12-advanced-ai-specialization/long-context-models-vs-rag-frontiers` | `appendices/long-context-models-vs-rag-frontiers` | Moved to Appendix |
| 51 | `12-advanced-ai-specialization/research-frontiers-and-reading-list` | `appendices/research-frontiers-and-reading-list` | Moved to Appendix |

## New Lessons Added in v2.0 (20 New Lessons)

- `02-python-backend-engineering/python-uv-typing-and-pydantic`
- `02-python-backend-engineering/fastapi-clean-architecture`
- `02-python-backend-engineering/async-httpx-and-openrouter-client`
- `02-python-backend-engineering/pytest-and-backend-testing`
- `03-database-storage-engineering/postgresql-and-sqlalchemy-2`
- `03-database-storage-engineering/alembic-migrations-and-pgvector`
- `03-database-storage-engineering/redis-caching-and-celery-queues`
- `03-database-storage-engineering/minio-s3-object-storage`
- `04-document-engineering/docling-tables-and-layout-serialization`
- `05-chunking-engineering/docling-hybrid-chunker`
- `05-chunking-engineering/parent-child-and-semantic-chunking`
- `07-vector-database-search/pgvector-indexes-and-operations`
- `10-advanced-rag-engineering/contextual-compression-and-parent-retrieval`
- `10-advanced-rag-engineering/framework-tradeoffs-llamaindex-haystack-dspy`
- `13-fullstack-rag-engineering/nextjs-shadcn-and-rag-ui`
- `13-fullstack-rag-engineering/tanstack-query-forms-and-zod`
- `13-fullstack-rag-engineering/streaming-citations-and-chat-history`
- `13-fullstack-rag-engineering/admin-kb-workflow-and-rbac`
- `14-production-rag-engineering/docker-nginx-and-ci-cd`
