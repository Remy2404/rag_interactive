# RAG Academy v2.0 — Practical Engineering Labs (`labs/`)

មេរៀនទាំង ១៥ Modules មាន Lab ប្រតិបត្តិផ្ទាល់ខ្លួន ដែលកសាងបន្តគ្នាជាជំហានៗ (Incremental Engineering) និងរួមបញ្ចូលទិន្នន័យសាកល្បងជា **ភាសាខ្មែរ និងអង់គ្លេស**។

## បញ្ជី Labs ទាំង ១៥

1. `labs/01-ai-llm-rag-fundamentals` — Token Budget, Prompt Grounding & Hallucination Guard
2. `labs/02-python-backend-engineering` — FastAPI Clean Architecture, Pydantic v2 & Async HTTPX OpenRouter Client
3. `labs/03-database-storage-engineering` — SQLAlchemy 2.x Repositories, pgvector SQL Builder & Outbox/Storage
4. `labs/04-document-engineering` — Bilingual Unicode NFC Cleaner, Table Serialization & Incremental SHA-256 Sync
5. `labs/05-chunking-engineering` — Heading-Aware Hybrid Chunker & Parent-Child Linking
6. `labs/06-embedding-engineering` — Normalized Cosine Similarity, Matryoshka Truncation & Khmer Text Parity
7. `labs/07-vector-database-search` — Memory Estimator, SQ8 Rescoring & Pre-Filtered ACL Search
8. `labs/08-retrieval-reranking` — Bilingual BM25 (Khmer 3-grams) + RRF Fusion + Extractive Compression
9. `labs/09-rag-pipeline-engineering` — End-to-End Clean RAG Pipeline, XML Citation Verifier & SSE Formatter
10. `labs/10-advanced-rag-engineering` — Conditional Query Rewrite, Parent Resolution & Safe Read-Only SQL Guard
11. `labs/11-agentic-rag-engineering` — LangGraph CRAG StateGraph, Multi-Hop Guardrails & HITL Memory
12. `labs/12-rag-evaluation-testing` — Recall@K, MRR, NDCG, Cohen's Kappa & Paired Bootstrap CI Gate
13. `labs/13-fullstack-rag-engineering` — Zod Contracts, RBAC State Machine & UTF-8 Safe SSE Frame Parser (TS + Python)
14. `labs/14-production-rag-engineering` — ACL-Scoped Cache, PII Redaction, Prometheus/OTel & Circuit Breaker
15. `labs/15-enterprise-rag-capstone` — Enterprise Spec Invariants, Dual-Hash Sync & PRR Sign-off Audit

## របៀបដំណើរការ Lab នីមួយៗ

```bash
cd labs/01-ai-llm-rag-fundamentals
uv sync --python 3.12
uv run pytest -v
```
