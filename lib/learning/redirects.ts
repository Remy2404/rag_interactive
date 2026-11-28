export const LEGACY_DOCS_REDIRECTS: Record<string, string> = {
  // v0 legacy slug
  "foundations/embeddings-and-cosine-similarity":
    "/docs/06-embedding-engineering/embeddings-and-cosine-similarity",

  // Legacy module index pages
  "01-ai-fundamentals": "/docs/01-ai-llm-rag-fundamentals",
  "02-mathematics": "/docs/appendices",
  "03-embedding-engineering": "/docs/06-embedding-engineering",
  "05-vector-databases": "/docs/07-vector-database-search",
  "06-basic-rag": "/docs/09-rag-pipeline-engineering",
  "07-advanced-rag": "/docs/10-advanced-rag-engineering",
  "08-agentic-rag": "/docs/11-agentic-rag-engineering",
  "09-rag-evaluation": "/docs/12-rag-evaluation-testing",
  "10-production-rag": "/docs/14-production-rag-engineering",
  "11-enterprise-capstone": "/docs/15-enterprise-rag-capstone",
  "12-advanced-ai-specialization": "/docs/appendices",

  // Legacy Module 01
  "01-ai-fundamentals/how-llms-work": "/docs/01-ai-llm-rag-fundamentals/how-llms-work",
  "01-ai-fundamentals/tokenization-and-context-limits":
    "/docs/01-ai-llm-rag-fundamentals/tokenization-and-context-limits",
  "01-ai-fundamentals/prompting-and-hallucinations":
    "/docs/01-ai-llm-rag-fundamentals/prompting-and-hallucinations",
  "01-ai-fundamentals/why-rag-exists": "/docs/01-ai-llm-rag-fundamentals/why-rag-exists",

  // Legacy Module 02
  "02-mathematics/vectors-and-linear-algebra": "/docs/appendices/vectors-and-linear-algebra",
  "02-mathematics/embeddings-and-cosine-similarity":
    "/docs/06-embedding-engineering/embeddings-and-cosine-similarity",
  "02-mathematics/similarity-metrics-and-normalization":
    "/docs/06-embedding-engineering/similarity-metrics-and-normalization",
  "02-mathematics/dimensionality-reduction-and-projection":
    "/docs/appendices/dimensionality-reduction-and-projection",

  // Legacy Module 03
  "03-embedding-engineering/bi-encoders-vs-cross-encoders":
    "/docs/08-retrieval-reranking/bi-encoders-vs-cross-encoders",
  "03-embedding-engineering/multilingual-and-khmer-embeddings":
    "/docs/06-embedding-engineering/multilingual-and-khmer-embeddings",
  "03-embedding-engineering/sparse-and-late-interaction-embeddings":
    "/docs/06-embedding-engineering/sparse-and-late-interaction-embeddings",
  "03-embedding-engineering/fine-tuning-and-matryoshka-embeddings":
    "/docs/06-embedding-engineering/fine-tuning-and-matryoshka-embeddings",

  // Legacy Module 04
  "04-document-engineering/document-parsing-and-ocr":
    "/docs/04-document-engineering/docling-parsing-and-ocr",
  "04-document-engineering/chunking-strategies-and-overlap":
    "/docs/05-chunking-engineering/chunking-strategies-and-overlap",

  // Legacy Module 05
  "05-vector-databases/bm25-and-lexical-retrieval":
    "/docs/08-retrieval-reranking/bm25-and-lexical-retrieval",
  "05-vector-databases/ann-algorithms-hnsw-ivf":
    "/docs/07-vector-database-search/ann-algorithms-hnsw-ivf",
  "05-vector-databases/metadata-filtering-and-hybrid-storage":
    "/docs/07-vector-database-search/metadata-filtering-and-hybrid-storage",
  "05-vector-databases/pgvector-qdrant-and-vector-stores":
    "/docs/07-vector-database-search/pgvector-qdrant-and-vector-stores",

  // Legacy Module 06
  "06-basic-rag/end-to-end-rag-pipeline":
    "/docs/09-rag-pipeline-engineering/end-to-end-rag-pipeline",
  "06-basic-rag/prompt-augmentation-and-citations":
    "/docs/09-rag-pipeline-engineering/prompt-augmentation-and-citations",
  "06-basic-rag/streaming-and-error-handling":
    "/docs/09-rag-pipeline-engineering/streaming-and-error-handling",
  "06-basic-rag/naive-rag-failure-modes":
    "/docs/09-rag-pipeline-engineering/naive-rag-failure-modes",

  // Legacy Module 07
  "07-advanced-rag/query-rewriting-and-hyde":
    "/docs/10-advanced-rag-engineering/query-rewriting-and-hyde",
  "07-advanced-rag/hybrid-search-and-rrf":
    "/docs/08-retrieval-reranking/hybrid-search-and-rrf",
  "07-advanced-rag/reranking-and-context-compression":
    "/docs/08-retrieval-reranking/reranking-and-context-compression",
  "07-advanced-rag/graph-rag-and-structured-retrieval":
    "/docs/10-advanced-rag-engineering/graph-rag-and-structured-retrieval",

  // Legacy Module 08
  "08-agentic-rag/query-routing-and-intent-classification":
    "/docs/11-agentic-rag-engineering/query-routing-and-intent-classification",
  "08-agentic-rag/self-rag-and-crag": "/docs/11-agentic-rag-engineering/self-rag-and-crag",
  "08-agentic-rag/multi-step-iterative-retrieval":
    "/docs/11-agentic-rag-engineering/multi-step-iterative-retrieval",
  "08-agentic-rag/memory-and-multi-agent-rag":
    "/docs/11-agentic-rag-engineering/memory-and-multi-agent-rag",

  // Legacy Module 09
  "09-rag-evaluation/retrieval-metrics-recall-mrr-ndcg":
    "/docs/12-rag-evaluation-testing/retrieval-metrics-recall-mrr-ndcg",
  "09-rag-evaluation/generation-faithfulness-and-relevance":
    "/docs/12-rag-evaluation-testing/generation-faithfulness-and-relevance",
  "09-rag-evaluation/golden-datasets-and-synthetic-eval":
    "/docs/12-rag-evaluation-testing/golden-datasets-and-synthetic-eval",
  "09-rag-evaluation/ci-regression-testing-for-rag":
    "/docs/12-rag-evaluation-testing/ci-regression-testing-for-rag",

  // Legacy Module 10
  "10-production-rag/latency-caching-and-cost-optimization":
    "/docs/14-production-rag-engineering/latency-caching-and-cost-optimization",
  "10-production-rag/security-pii-and-acl-filtering":
    "/docs/14-production-rag-engineering/security-pii-and-acl-filtering",
  "10-production-rag/observability-tracing-and-feedback":
    "/docs/14-production-rag-engineering/observability-tracing-and-feedback",
  "10-production-rag/scaling-index-updates-and-slas":
    "/docs/14-production-rag-engineering/scaling-index-updates-and-slas",
  "10-production-rag/end-to-end-rag-system-architecture":
    "/docs/14-production-rag-engineering/end-to-end-rag-system-architecture",

  // Legacy Module 11
  "11-enterprise-capstone/capstone-architecture-and-spec":
    "/docs/15-enterprise-rag-capstone/capstone-architecture-and-spec",
  "11-enterprise-capstone/capstone-ingestion-and-acl-index":
    "/docs/15-enterprise-rag-capstone/capstone-ingestion-and-acl-index",
  "11-enterprise-capstone/capstone-hybrid-rerank-and-eval":
    "/docs/15-enterprise-rag-capstone/capstone-hybrid-rerank-and-eval",
  "11-enterprise-capstone/capstone-deployment-and-review":
    "/docs/15-enterprise-rag-capstone/capstone-deployment-and-review",
  "11-enterprise-capstone/enterprise-rag-project-structure":
    "/docs/15-enterprise-rag-capstone/enterprise-rag-project-structure",

  // Legacy Module 12
  "12-advanced-ai-specialization/multimodal-rag-images-and-tables":
    "/docs/appendices/multimodal-rag-images-and-tables",
  "12-advanced-ai-specialization/fine-tuning-generators-for-rag":
    "/docs/appendices/fine-tuning-generators-for-rag",
  "12-advanced-ai-specialization/long-context-models-vs-rag-frontiers":
    "/docs/appendices/long-context-models-vs-rag-frontiers",
  "12-advanced-ai-specialization/research-frontiers-and-reading-list":
    "/docs/appendices/research-frontiers-and-reading-list",
};

export function resolveDocsRedirect(slug?: string[]): string | null {
  if (!slug || slug.length === 0) return null;
  const key = slug.join("/").replace(/\/$/, "");
  return LEGACY_DOCS_REDIRECTS[key] ?? null;
}
