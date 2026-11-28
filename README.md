# RAG Academy v2.0 — Full-Stack RAG Engineering

An engineering-first, bilingual (Khmer explanations + English technical terminology & code) interactive textbook, lab suite, and portfolio repository built with **Next.js 16**, **Fumadocs**, **Mafs**, **Python 3.12 (`uv`)**, **FastAPI**, **PostgreSQL + `pgvector`**, **Docling**, **LangChain / LangGraph**, and **Ragas**.

## What Is Included

- **15 Core Engineering Modules (63 Lessons) + 6 Optional Math/Research Appendices (69 Total MDX Lessons)** in `content/docs/`
- **Interactive Visualizations & Playgrounds** in `components/learning/` (`VectorPlayground`, `CosineSimilarityLab`, `TokenizationPlayground`, `ChunkingPlayground`, `VectorSearchPlayground`, `RAGPipelineExplorer`, `SystemArchitectureDiagram`, `DatabaseERDiagram`, `ProjectTreeExplorer`, `StepDiagram`, `AnimatedExplainer`)
- **15 Runnable Engineering Labs (`labs/01-...` to `labs/15-...`)** with Khmer + English sample datasets, starter scaffolds, reference solutions, `uv.lock`, and `pytest` suites
- **3 Milestone Portfolio Projects (`projects/`)**:
  1. `projects/01-document-intelligence-rag/` — Docling + HybridChunker + Sentence Transformers + PostgreSQL/`pgvector` + Verified Citations
  2. `projects/02-enterprise-customer-faq-rag/` — Full-Stack FastAPI + Next.js/TanStack Query/Zod + Auth/RBAC + Draft/Publish + Hybrid Search + Analytics + Nginx/Docker
  3. `projects/03-agentic-rag-platform/` — LangChain Tools + LangGraph StateGraph + Checkpointing + Human-in-the-Loop + Evaluation + OTel/Prometheus Observability
- **Legacy URL Compatibility**: Full v1.0 -> v2.0 migration map (`MIGRATION_MAP.md`) and Next.js runtime redirects (`lib/learning/redirects.ts`).

## Verification & Development Commands

### Frontend & Curriculum Textbook
```bash
pnpm install
pnpm test        # Unit + curriculum + redirect + internal link verification
pnpm typecheck   # TypeScript strict verification
pnpm lint        # ESLint
pnpm build       # Production Next.js + Fumadocs MDX build
pnpm dev         # Local textbook server
```

### Python Labs & Portfolio Projects (`uv` + Python 3.12)
```bash
cd labs/01-ai-llm-rag-fundamentals
uv sync --python 3.12
uv run pytest -v
```
