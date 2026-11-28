# RAG Academy — Course Implementation Progress

**Status**: `50 / 50` lessons implemented across all `12 / 12` modules (`0` placeholders remaining).

## Summary

| Metric | Count |
|---|---|
| Total Modules | 12 |
| Total Module Index Pages | 12 |
| Total Lessons | 50 |
| Implemented & Validated Lessons | 50 |
| Planned / Placeholder Lessons | 0 |
| Estimated Total Curriculum Time | ~31.8 hours |

## Module & Lesson Tracker

### Module 01: AI & LLM Fundamentals (`01-ai-fundamentals/`)
- [x] [How LLMs Generate Text & Context Windows](content/docs/01-ai-fundamentals/how-llms-work.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Tokenization, BPE & Multilingual Context Limits](content/docs/01-ai-fundamentals/tokenization-and-context-limits.mdx) — **Implemented** (`StepDiagram`, `TokenizationPlayground`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Prompt Grounding & Why LLMs Hallucinate](content/docs/01-ai-fundamentals/prompting-and-hallucinations.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Fine-Tuning vs Long Context vs RAG](content/docs/01-ai-fundamentals/why-rag-exists.mdx) — **Implemented** (`StepDiagram`, `RAGPipelineExplorer`, `InteractiveQuiz`, `LessonProgress`)

### Module 02: Mathematics for RAG (`02-mathematics/`)
- [x] [Vectors, Norms & Dot Products](content/docs/02-mathematics/vectors-and-linear-algebra.mdx) — **Implemented** (`StepDiagram`, `VectorPlayground`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Embeddings និង Cosine Similarity](content/docs/02-mathematics/embeddings-and-cosine-similarity.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `EmbeddingPlot`, `VectorPlayground`, `CosineSimilarityLab`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Cosine vs Dot Product vs Euclidean Distance](content/docs/02-mathematics/similarity-metrics-and-normalization.mdx) — **Implemented** (`StepDiagram`, `CosineSimilarityLab`, `InteractiveQuiz`, `LessonProgress`)
- [x] [High-Dimensional Geometry, PCA & UMAP](content/docs/02-mathematics/dimensionality-reduction-and-projection.mdx) — **Implemented** (`StepDiagram`, `EmbeddingPlot`, `InteractiveQuiz`, `LessonProgress`)

### Module 03: Embedding Engineering (`03-embedding-engineering/`)
- [x] [Bi-Encoders vs Cross-Encoders](content/docs/03-embedding-engineering/bi-encoders-vs-cross-encoders.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Multilingual & Khmer Embedding Models](content/docs/03-embedding-engineering/multilingual-and-khmer-embeddings.mdx) — **Implemented** (`StepDiagram`, `TokenizationPlayground`, `EmbeddingPlot`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Sparse (SPLADE) & Late-Interaction (ColBERT)](content/docs/03-embedding-engineering/sparse-and-late-interaction-embeddings.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Fine-Tuning & Matryoshka Embeddings](content/docs/03-embedding-engineering/fine-tuning-and-matryoshka-embeddings.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)

### Module 04: Document Engineering (`04-document-engineering/`)
- [x] [PDF, Tables & Khmer OCR Parsing](content/docs/04-document-engineering/document-parsing-and-ocr.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Chunking Strategies & Context Overlap](content/docs/04-document-engineering/chunking-strategies-and-overlap.mdx) — **Implemented** (`StepDiagram`, `ChunkingPlayground`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Metadata Extraction & Contextual Enrichment](content/docs/04-document-engineering/metadata-extraction-and-enrichment.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Incremental & Idempotent Ingestion Pipelines](content/docs/04-document-engineering/incremental-ingestion-pipelines.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)

### Module 05: Vector Databases & Information Retrieval (`05-vector-databases/`)
- [x] [Inverted Indexes, TF-IDF & BM25](content/docs/05-vector-databases/bm25-and-lexical-retrieval.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [ANN Algorithms: HNSW, IVF & Quantization](content/docs/05-vector-databases/ann-algorithms-hnsw-ivf.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Pre-Filtering vs Post-Filtering in Vector Search](content/docs/05-vector-databases/metadata-filtering-and-hybrid-storage.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [pgvector, Qdrant & Choosing a Vector Store](content/docs/05-vector-databases/pgvector-qdrant-and-vector-stores.mdx) — **Implemented** (`StepDiagram`, `VectorSearchPlayground`, `InteractiveQuiz`, `LessonProgress`)

### Module 06: Build Your First RAG System (`06-basic-rag/`)
- [x] [End-to-End RAG Pipeline from Scratch](content/docs/06-basic-rag/end-to-end-rag-pipeline.mdx) — **Implemented** (`StepDiagram`, `RAGPipelineExplorer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Context Packing & Inline Citations](content/docs/06-basic-rag/prompt-augmentation-and-citations.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Streaming, Thresholds & Safe Abstention](content/docs/06-basic-rag/streaming-and-error-handling.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Diagnosing Naive RAG Failure Modes](content/docs/06-basic-rag/naive-rag-failure-modes.mdx) — **Implemented** (`StepDiagram`, `RAGPipelineExplorer`, `InteractiveQuiz`, `LessonProgress`)

### Module 07: Advanced RAG Techniques (`07-advanced-rag/`)
- [x] [Query Rewriting, Multi-Query & HyDE](content/docs/07-advanced-rag/query-rewriting-and-hyde.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `VectorSearchPlayground`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Hybrid Search & Reciprocal Rank Fusion](content/docs/07-advanced-rag/hybrid-search-and-rrf.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `VectorSearchPlayground`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Cross-Encoder Reranking & Compression](content/docs/07-advanced-rag/reranking-and-context-compression.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [GraphRAG & Structured Text-to-SQL Routing](content/docs/07-advanced-rag/graph-rag-and-structured-retrieval.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)

### Module 08: Agentic RAG (`08-agentic-rag/`)
- [x] [Semantic Routing & Tool Selection](content/docs/08-agentic-rag/query-routing-and-intent-classification.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Corrective RAG (CRAG) & Self-RAG](content/docs/08-agentic-rag/self-rag-and-crag.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `RAGPipelineExplorer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Multi-Hop Reasoning & Iterative Retrieval](content/docs/08-agentic-rag/multi-step-iterative-retrieval.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Conversational Memory & Multi-Agent Retrieval](content/docs/08-agentic-rag/memory-and-multi-agent-rag.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)

### Module 09: RAG Evaluation & Testing (`09-rag-evaluation/`)
- [x] [Retrieval Metrics: Recall@K, MRR & NDCG](content/docs/09-rag-evaluation/retrieval-metrics-recall-mrr-ndcg.mdx) — **Implemented** (`StepDiagram`, `VectorSearchPlayground`, `InteractiveQuiz`, `LessonProgress`)
- [x] [The RAG Triad: Faithfulness & Relevance](content/docs/09-rag-evaluation/generation-faithfulness-and-relevance.mdx) — **Implemented** (`StepDiagram`, `RAGPipelineExplorer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Golden Datasets & LLM-as-a-Judge](content/docs/09-rag-evaluation/golden-datasets-and-synthetic-eval.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [CI Regression Testing for RAG](content/docs/09-rag-evaluation/ci-regression-testing-for-rag.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)

### Module 10: Production RAG Engineering (`10-production-rag/`)
- [x] [Latency Budgets, Semantic Caching & Cost](content/docs/10-production-rag/latency-caching-and-cost-optimization.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Document ACLs, PII & Prompt Injection Defense](content/docs/10-production-rag/security-pii-and-acl-filtering.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Observability, Tracing & Feedback Loops](content/docs/10-production-rag/observability-tracing-and-feedback.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Zero-Downtime Re-Indexing & SLAs](content/docs/10-production-rag/scaling-index-updates-and-slas.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [End-to-End RAG System Architecture](content/docs/10-production-rag/end-to-end-rag-system-architecture.mdx) — **Implemented** (`SystemArchitectureDiagram`, `DatabaseERDiagram`, `StepDiagram`, `AnimatedExplainer`, `RAGPipelineExplorer`, `VectorSearchPlayground`, `InteractiveQuiz`, `LessonProgress`)

### Module 11: Enterprise RAG Capstone (`11-enterprise-capstone/`)
- [x] [Capstone Spec: Enterprise Knowledge Assistant](content/docs/11-enterprise-capstone/capstone-architecture-and-spec.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Capstone Part 2: Ingestion & ACL Vector Index](content/docs/11-enterprise-capstone/capstone-ingestion-and-acl-index.mdx) — **Implemented** (`StepDiagram`, `ChunkingPlayground`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Capstone Part 3: Hybrid Reranking & Eval Suite](content/docs/11-enterprise-capstone/capstone-hybrid-rerank-and-eval.mdx) — **Implemented** (`StepDiagram`, `VectorSearchPlayground`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Capstone Part 4: Production Hardening & Review](content/docs/11-enterprise-capstone/capstone-deployment-and-review.mdx) — **Implemented** (`StepDiagram`, `RAGPipelineExplorer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Enterprise RAG Project Structure & Implementation Blueprint](content/docs/11-enterprise-capstone/enterprise-rag-project-structure.mdx) — **Implemented** (`ProjectTreeExplorer`, `StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)

### Module 12: Advanced AI Specialization (`12-advanced-ai-specialization/`)
- [x] [Multimodal RAG: Vision Encoders & ColPali](content/docs/12-advanced-ai-specialization/multimodal-rag-images-and-tables.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [RAFT: Retrieval-Aware Fine-Tuning](content/docs/12-advanced-ai-specialization/fine-tuning-generators-for-rag.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Long-Context Caching & Context Engineering](content/docs/12-advanced-ai-specialization/long-context-models-vs-rag-frontiers.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
- [x] [Research Frontiers & Engineering Reading List](content/docs/12-advanced-ai-specialization/research-frontiers-and-reading-list.mdx) — **Implemented** (`StepDiagram`, `AnimatedExplainer`, `InteractiveQuiz`, `LessonProgress`)
