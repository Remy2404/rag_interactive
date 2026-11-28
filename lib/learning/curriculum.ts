import { LEGACY_DOCS_REDIRECTS } from "./redirects";

export type LessonStatus = "Planned" | "In Progress" | "Implemented" | "Completed";

export interface CurriculumLesson {
  id: string;
  slug: string;
  title: string;
  khmerTitle: string;
  status: Exclude<LessonStatus, "Completed">;
  estimatedMinutes: number;
  objectives: readonly string[];
  prerequisites: readonly string[];
  keyConcepts: readonly string[];
  labRef?: string;
}

export interface CurriculumModule {
  number: string;
  folder: string;
  title: string;
  khmerTitle: string;
  description: string;
  estimatedHours: number;
  objectives: readonly string[];
  prerequisites: readonly string[];
  lessons: readonly CurriculumLesson[];
  labFolder?: string;
  isAppendix?: boolean;
}

export const CURRICULUM_MODULES: readonly CurriculumModule[] = [
  {
    number: "01",
    folder: "01-ai-llm-rag-fundamentals",
    title: "AI, LLM & RAG Fundamentals",
    khmerTitle: "មូលដ្ឋានគ្រឹះ AI, LLM និង RAG",
    description:
      "យល់ដឹងពីរបៀបដែល LLM ដំណើរការ ដែនកំណត់ Context Window, Tokenization ខ្មែរ-អង់គ្លេស Structured Grounding តាម OpenRouter និងមូលហេតុដែល RAG ចាំបាច់ក្នុង Production។",
    estimatedHours: 2.5,
    labFolder: "labs/01-ai-llm-rag-fundamentals",
    objectives: [
      "ពន្យល់យន្តការ Next-Token Prediction, KV Cache និង Context Window Budgets",
      "វាស់វែង Token Fertility រវាងភាសាអង់គ្លេស និងភាសាខ្មែរដោយប្រើ Real Tokenizers",
      "អនុវត្ត Grounded Prompting ជាមួយ Pydantic Structured Output និង OpenRouter API",
    ],
    prerequisites: ["Python 3.12+ basics", "JSON និង HTTP REST APIs"],
    lessons: [
      {
        id: "01-ai-llm-rag-fundamentals/how-llms-work",
        slug: "01-ai-llm-rag-fundamentals/how-llms-work",
        title: "How LLMs Generate Text & Context Windows",
        khmerTitle: "របៀបដែល LLM បង្កើតអត្ថបទ និង Context Windows",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "យល់ពី Autoregressive Token Generation, Temperature/Top-p និង KV Cache",
          "ដឹងពីដែនកំណត់នៃ Parametric Memory ក្នុងការកសាងប្រព័ន្ធ Enterprise",
        ],
        prerequisites: ["Python 3.12+ basics"],
        keyConcepts: ["Transformer Decoder", "Context Window", "Parametric Knowledge", "KV Cache"],
        labRef: "labs/01-ai-llm-rag-fundamentals",
      },
      {
        id: "01-ai-llm-rag-fundamentals/tokenization-and-context-limits",
        slug: "01-ai-llm-rag-fundamentals/tokenization-and-context-limits",
        title: "Tokenization, BPE & Multilingual Context Limits",
        khmerTitle: "Tokenization, BPE និងដែនកំណត់បរិបទពហុភាសា",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "បង្ហាញពីរបៀប Subword Tokenizers បំបែកពាក្យអង់គ្លេស និងអក្សរខ្មែរ",
          "គណនា Token Budget និងថ្លៃដើម API មុនបញ្ជូន Context ទៅ OpenRouter",
        ],
        prerequisites: ["01-ai-llm-rag-fundamentals/how-llms-work"],
        keyConcepts: ["BPE", "UTF-8 Bytes", "Token Fertility", "Context Budget"],
        labRef: "labs/01-ai-llm-rag-fundamentals",
      },
      {
        id: "01-ai-llm-rag-fundamentals/prompting-and-hallucinations",
        slug: "01-ai-llm-rag-fundamentals/prompting-and-hallucinations",
        title: "Prompt Grounding & Why LLMs Hallucinate",
        khmerTitle: "ការរចនា Prompt និងមូលហេតុដែល LLM Hallucinate",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "បែងចែករវាង Intrinsic និង Extrinsic Hallucinations",
          "អនុវត្ត Grounding System Prompts និង Pydantic Citation Validation",
        ],
        prerequisites: ["01-ai-llm-rag-fundamentals/how-llms-work"],
        keyConcepts: ["Hallucination", "System Prompting", "Abstention", "Citation Grounding"],
        labRef: "labs/01-ai-llm-rag-fundamentals",
      },
      {
        id: "01-ai-llm-rag-fundamentals/why-rag-exists",
        slug: "01-ai-llm-rag-fundamentals/why-rag-exists",
        title: "Fine-Tuning vs Long Context vs RAG",
        khmerTitle: "Fine-Tuning ទល់នឹង Long Context ទល់នឹង RAG",
        status: "Implemented",
        estimatedMinutes: 30,
        objectives: [
          "វាយតម្លៃ Trade-offs រវាង Latency, Cost, Freshness និង Access Control",
          "ជ្រើសរើស RAG Architecture នៅពេលទិន្នន័យផ្លាស់ប្តូរញឹកញាប់ ឬមាន RBAC",
        ],
        prerequisites: ["01-ai-llm-rag-fundamentals/prompting-and-hallucinations"],
        keyConcepts: ["RAG vs Fine-Tuning", "Data Freshness", "Context Rot", "Attribution"],
        labRef: "labs/01-ai-llm-rag-fundamentals",
      },
    ],
  },
  {
    number: "02",
    folder: "02-python-backend-engineering",
    title: "Python & Backend Engineering",
    khmerTitle: "វិស្វកម្ម Python និង Backend API",
    description:
      "កសាងមូលដ្ឋានវិស្វកម្ម Backend ស្អាតជាមួយ Python 3.12+, uv, Pydantic v2, FastAPI Clean Architecture, Async HTTPX + OpenRouter និង Pytest។",
    estimatedHours: 3,
    labFolder: "labs/02-python-backend-engineering",
    objectives: [
      "គ្រប់គ្រង Dependency & Environment ដោយប្រើ uv, pyproject.toml និង Pydantic Settings",
      "រចនា FastAPI Modular Architecture (Router -> Service -> Repository) ជាមួយ DI",
      "សរសេរ Async HTTPX Client សម្រាប់ OpenRouter រួមទាំង Retry, Timeout និង Pytest",
    ],
    prerequisites: ["Module 01: AI, LLM & RAG Fundamentals"],
    lessons: [
      {
        id: "02-python-backend-engineering/python-uv-typing-and-pydantic",
        slug: "02-python-backend-engineering/python-uv-typing-and-pydantic",
        title: "Python 3.12+, uv, Type Hints & Pydantic v2",
        khmerTitle: "Python 3.12+, uv, Type Hints និង Pydantic v2 Validation",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "ប្រើ uv និង pyproject.toml + uv.lock សម្រាប់ Reproducible Builds",
          "បង្កើត Pydantic v2 Schemas និង BaseSettings ដោយមិន Hardcode Secrets",
        ],
        prerequisites: ["Module 01"],
        keyConcepts: ["uv", "Pydantic v2", "BaseSettings", "Strict Typing"],
        labRef: "labs/02-python-backend-engineering",
      },
      {
        id: "02-python-backend-engineering/fastapi-clean-architecture",
        slug: "02-python-backend-engineering/fastapi-clean-architecture",
        title: "FastAPI Clean Architecture & Dependency Injection",
        khmerTitle: "FastAPI Clean Architecture, DI និង Structured Logging",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "បំបែក Router, Service, Repository និង Domain Exceptions យ៉ាងច្បាស់",
          "អនុវត្ត FastAPI Depends() និង JSON Structured Logging ជាមួយ Request IDs",
        ],
        prerequisites: ["02-python-backend-engineering/python-uv-typing-and-pydantic"],
        keyConcepts: ["FastAPI", "Dependency Injection", "Domain Exceptions", "Structured Logging"],
        labRef: "labs/02-python-backend-engineering",
      },
      {
        id: "02-python-backend-engineering/async-httpx-and-openrouter-client",
        slug: "02-python-backend-engineering/async-httpx-and-openrouter-client",
        title: "Async HTTPX & OpenRouter LLM Gateway Client",
        khmerTitle: "Async HTTPX Client និងការតភ្ជាប់ OpenRouter API",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "សរសេរ Async HTTPX Client មាន Connection Pooling, Timeouts និង Exponential Backoff",
          "គាំទ្រទាំង Standard Chat Completions និង SSE Streaming ពី OpenRouter",
        ],
        prerequisites: ["02-python-backend-engineering/fastapi-clean-architecture"],
        keyConcepts: ["HTTPX AsyncClient", "OpenRouter", "Retries", "SSE Streaming"],
        labRef: "labs/02-python-backend-engineering",
      },
      {
        id: "02-python-backend-engineering/pytest-and-backend-testing",
        slug: "02-python-backend-engineering/pytest-and-backend-testing",
        title: "Pytest Unit & Integration Testing for RAG APIs",
        khmerTitle: "ការសរសេរ Unit & Integration Tests ជាមួយ Pytest",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "ប្រើ Pytest Fixtures, Mock Transports (`httpx.MockTransport`) និង Dependency Overrides",
          "តេស្ត API Validation, Error Mapping និង Streaming Responses ដោយគ្មាន API Key ពិត",
        ],
        prerequisites: ["02-python-backend-engineering/async-httpx-and-openrouter-client"],
        keyConcepts: ["Pytest", "MockTransport", "Dependency Overrides", "TestClient"],
        labRef: "labs/02-python-backend-engineering",
      },
    ],
  },
  {
    number: "03",
    folder: "03-database-storage-engineering",
    title: "Database & Storage Engineering",
    khmerTitle: "វិស្វកម្ម Database និងប្រព័ន្ធផ្ទុកទិន្នន័យ",
    description:
      "រចនា Storage Layer ពេញលេញដោយប្រើ PostgreSQL, SQLAlchemy 2.x, Alembic + pgvector Migrations, Redis Caching, Celery Queues និង MinIO/S3 Object Storage។",
    estimatedHours: 3,
    labFolder: "labs/03-database-storage-engineering",
    objectives: [
      "សរសេរ SQLAlchemy 2.x ORM Models, Relationships និង ACID Transactions",
      "គ្រប់គ្រង Schema និង pgvector Extension តាមរយៈ Alembic Migrations",
      "រៀបចំ Redis Cache, Celery Background Workers និង MinIO S3 Storage",
    ],
    prerequisites: ["Module 02: Python & Backend Engineering"],
    lessons: [
      {
        id: "03-database-storage-engineering/postgresql-and-sqlalchemy-2",
        slug: "03-database-storage-engineering/postgresql-and-sqlalchemy-2",
        title: "PostgreSQL & SQLAlchemy 2.x Data Modeling",
        khmerTitle: "PostgreSQL និង SQLAlchemy 2.x Repository Pattern",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "ប្រើ `Mapped[]` និង `mapped_column()` ក្នុង SQLAlchemy 2.x សម្រាប់ Document/Chunk Tables",
          "គ្រប់គ្រង Session Lifecycle និង Transaction Rollbacks ក្នុង Repository Layer",
        ],
        prerequisites: ["Module 02"],
        keyConcepts: ["SQLAlchemy 2.x", "Mapped Columns", "ACID Transactions", "Repository Pattern"],
        labRef: "labs/03-database-storage-engineering",
      },
      {
        id: "03-database-storage-engineering/alembic-migrations-and-pgvector",
        slug: "03-database-storage-engineering/alembic-migrations-and-pgvector",
        title: "Alembic Schema Migrations & pgvector Setup",
        khmerTitle: "Alembic Migrations និងការដំឡើង pgvector Extension",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "បង្កើត Reversible Alembic Migrations រួមទាំង `CREATE EXTENSION IF NOT EXISTS vector`",
          "ប្រើ `pgvector.sqlalchemy.Vector` និង HNSW/GIN Indexes ក្នុង Migration Scripts",
        ],
        prerequisites: ["03-database-storage-engineering/postgresql-and-sqlalchemy-2"],
        keyConcepts: ["Alembic", "pgvector", "Schema Versioning", "Rollback Safety"],
        labRef: "labs/03-database-storage-engineering",
      },
      {
        id: "03-database-storage-engineering/redis-caching-and-celery-queues",
        slug: "03-database-storage-engineering/redis-caching-and-celery-queues",
        title: "Redis Caching & Celery Async Ingestion Workers",
        khmerTitle: "Redis Caching និង Celery Background Task Queues",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "បំបែក HTTP Upload (202 Accepted) ចេញពី Heavy Document Ingestion ដោយ Celery + Redis",
          "អនុវត្ត Idempotent Task Retries, Dead-Letter Handling និង Redis TTL Caching",
        ],
        prerequisites: ["03-database-storage-engineering/postgresql-and-sqlalchemy-2"],
        keyConcepts: ["Redis", "Celery Workers", "Task Retries", "Async Ingestion"],
        labRef: "labs/03-database-storage-engineering",
      },
      {
        id: "03-database-storage-engineering/minio-s3-object-storage",
        slug: "03-database-storage-engineering/minio-s3-object-storage",
        title: "MinIO / S3-Compatible Object Storage & Content Hashing",
        khmerTitle: "MinIO / S3 Object Storage និង Content-Addressed Ingestion",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "រក្សាទុក Raw PDF/DOCX ដោយសុវត្ថិភាពក្នុង MinIO/S3 តាម SHA-256 Key",
          "បង្កើត Presigned Download URLs និងការពារ Path Traversal / Oversized Uploads",
        ],
        prerequisites: ["03-database-storage-engineering/redis-caching-and-celery-queues"],
        keyConcepts: ["MinIO", "S3 API", "SHA-256 Deduplication", "Presigned URLs"],
        labRef: "labs/03-database-storage-engineering",
      },
    ],
  },
  {
    number: "04",
    folder: "04-document-engineering",
    title: "Document Engineering",
    khmerTitle: "វិស្វកម្មឯកសារ និងការរៀបចំទិន្នន័យ",
    description:
      "រៀនពីការទាញអត្ថបទពី PDF/DOCX/HTML/តារាងដោយ Docling, Khmer OCR & Unicode Cleanup, Metadata Enrichment និង Idempotent Ingestion Pipelines។",
    estimatedHours: 2.5,
    labFolder: "labs/04-document-engineering",
    objectives: [
      "បម្លែងឯកសារស្មុគស្មាញ (PDF មានតារាង, Scanned Khmer docs) ទៅជា Structured DoclingDocument / Markdown",
      "សម្អាត Khmer Unicode (NFC, Zero-Width Space) និង Serialize តារាងយ៉ាងត្រឹមត្រូវ",
      "រចនា Metadata Schemas និង Idempotent Ingestion Pipelines ជាមួយ Content Hashing",
    ],
    prerequisites: ["Module 03: Database & Storage Engineering"],
    lessons: [
      {
        id: "04-document-engineering/docling-parsing-and-ocr",
        slug: "04-document-engineering/docling-parsing-and-ocr",
        title: "Docling Document Parsing, PDFs & Khmer OCR",
        khmerTitle: "ការ Parse PDF និង OCR អក្សរខ្មែរដោយ Docling",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "ប្រើ Docling `DocumentConverter` ដើម្បីទាញប្លង់ Reading Order ត្រឹមត្រូវ",
          "បែងចែក Digital vs Scanned PDFs និងសម្អាតបញ្ហា Khmer OCR/Unicode",
        ],
        prerequisites: ["Module 03"],
        keyConcepts: ["Docling", "Layout Parsing", "OCR Pipeline", "Khmer Unicode"],
        labRef: "labs/04-document-engineering",
      },
      {
        id: "04-document-engineering/docling-tables-and-layout-serialization",
        slug: "04-document-engineering/docling-tables-and-layout-serialization",
        title: "Docling Tables, Sections & Bilingual Normalization",
        khmerTitle: "ការ Serialize តារាង Docling និងស្តង់ដារអត្ថបទខ្មែរ-អង់គ្លេស",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "បម្លែងតារាងពី Docling ទៅជា Markdown Tables និង Key-Value Row Records",
          "រក្សា Section Hierarchy (`h1 > h2 > h3`) និង Page Provenance សម្រាប់ Citations",
        ],
        prerequisites: ["04-document-engineering/docling-parsing-and-ocr"],
        keyConcepts: ["Table Serialization", "Section Tree", "NFC Normalization", "Provenance"],
        labRef: "labs/04-document-engineering",
      },
      {
        id: "04-document-engineering/metadata-extraction-and-enrichment",
        slug: "04-document-engineering/metadata-extraction-and-enrichment",
        title: "Metadata Extraction & Contextual Enrichment",
        khmerTitle: "ការទាញ Metadata និង Contextual Retrieval",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "រចនា Pydantic Metadata Schema (source, date, section, acl_roles) សម្រាប់ Filtering",
          "បន្ថែម Document Title/Section Header Context ទៅលើ Chunk មុន Embed",
        ],
        prerequisites: ["04-document-engineering/docling-tables-and-layout-serialization"],
        keyConcepts: ["Contextual Headers", "Metadata Schema", "Document Lineage"],
        labRef: "labs/04-document-engineering",
      },
      {
        id: "04-document-engineering/incremental-ingestion-pipelines",
        slug: "04-document-engineering/incremental-ingestion-pipelines",
        title: "Incremental & Idempotent Ingestion Pipelines",
        khmerTitle: "Ingestion Pipelines និងការការពារទិន្នន័យស្ទួន",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "ប្រើ SHA-256 Content Hash ដើម្បីរកឯកសារកែប្រែ ឬលុបចោលដោយមិន Re-embed ទាំងអស់",
          "គ្រប់គ្រង Document Versions, Soft Deletes និង Orphaned Chunks ក្នុង PostgreSQL",
        ],
        prerequisites: ["04-document-engineering/metadata-extraction-and-enrichment"],
        keyConcepts: ["Idempotency", "SHA-256 Hashing", "Tombstones", "Sync Pipeline"],
        labRef: "labs/04-document-engineering",
      },
    ],
  },
  {
    number: "05",
    folder: "05-chunking-engineering",
    title: "Chunking Engineering",
    khmerTitle: "វិស្វកម្មការកាត់បំបែកឯកសារ (Chunking)",
    description:
      "ស្ទាត់ជំនាញក្នុងការកាត់បំបែកឯកសារសម្រាប់ Production RAG៖ Recursive Splitting, Docling HybridChunker, Tokenizer Bounds, Parent-Child និងភាសាខ្មែរ។",
    estimatedHours: 2,
    labFolder: "labs/05-chunking-engineering",
    objectives: [
      "តុល្យភាព Chunk Size, Overlap និង Token Limits តាម Embedding Model",
      "ប្រើ Docling HybridChunker ដើម្បីកាត់ឯកសារដោយគោរព Headings និង Tables",
      "អនុវត្ត Parent-Child Hierarchical Chunking និង Khmer Sentence Boundaries",
    ],
    prerequisites: ["Module 04: Document Engineering"],
    lessons: [
      {
        id: "05-chunking-engineering/chunking-strategies-and-overlap",
        slug: "05-chunking-engineering/chunking-strategies-and-overlap",
        title: "Chunking Strategies & Context Overlap",
        khmerTitle: "យុទ្ធសាស្ត្រ Chunking និងការកំណត់ Overlap",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "ប្រៀបធៀប Fixed-Size, Recursive Character និង Markdown-Header Chunking",
          "តុល្យភាពរវាង Retrieval Precision និង Context Completeness",
        ],
        prerequisites: ["Module 04"],
        keyConcepts: ["Chunk Size", "Overlap", "Recursive Splitting", "Boundary Preservation"],
        labRef: "labs/05-chunking-engineering",
      },
      {
        id: "05-chunking-engineering/docling-hybrid-chunker",
        slug: "05-chunking-engineering/docling-hybrid-chunker",
        title: "Docling HybridChunker: Structure + Token Bounds",
        khmerTitle: "Docling HybridChunker៖ ការរួមបញ្ចូល Structure និង Tokenizer",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "កំណត់រចនាសម្ព័ន្ធ `HybridChunker` ជាមួយ Hugging Face Tokenizer (e.g. BGE-M3)",
          "បញ្ចូល Contextual Headings (`chunker.contextualize(chunk)`) ដោយស្វ័យប្រវត្តិ",
        ],
        prerequisites: ["05-chunking-engineering/chunking-strategies-and-overlap"],
        keyConcepts: ["HybridChunker", "HuggingFaceTokenizer", "Contextualize", "Merge Peers"],
        labRef: "labs/05-chunking-engineering",
      },
      {
        id: "05-chunking-engineering/parent-child-and-semantic-chunking",
        slug: "05-chunking-engineering/parent-child-and-semantic-chunking",
        title: "Parent-Child & Khmer-Aware Semantic Chunking",
        khmerTitle: "Parent-Child Chunking និងការកាត់ប្រយោគភាសាខ្មែរ",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "Embed Child Chunks តូចៗសម្រាប់ Search Precision ប៉ុន្តែបញ្ជូន Parent Section ទៅ LLM",
          "ដោះស្រាយប្រយោគខ្មែរគ្មាន Space (`។`, `៕`) កុំឱ្យកាត់ពាក្យពាក់កណ្តាល",
        ],
        prerequisites: ["05-chunking-engineering/docling-hybrid-chunker"],
        keyConcepts: ["Parent-Child", "Small-to-Big", "Khmer Punctuation", "Token Alignment"],
        labRef: "labs/05-chunking-engineering",
      },
    ],
  },
  {
    number: "06",
    folder: "06-embedding-engineering",
    title: "Embedding Engineering",
    khmerTitle: "វិស្វកម្ម Embedding",
    description:
      "ជ្រើសរើស ដំណើរការ និងវាយតម្លៃ Embedding Models ពិតប្រាកដ (Sentence Transformers, Hugging Face BGE-M3, Sparse/SPLADE, Matryoshka) រួមទាំង Cosine & Distance Metrics។",
    estimatedHours: 3,
    labFolder: "labs/06-embedding-engineering",
    objectives: [
      "បង្កើត Dense Embeddings ដោយ Sentence Transformers និងគណនា Cosine/Dot/L2 Metrics",
      "ដោះស្រាយ Multilingual & Khmer-English Cross-Lingual Retrieval",
      "ប្រើ Sparse (SPLADE), Late-Interaction (ColBERT) និង Matryoshka Dimension Reduction",
    ],
    prerequisites: ["Module 05: Chunking Engineering"],
    lessons: [
      {
        id: "06-embedding-engineering/embeddings-and-cosine-similarity",
        slug: "06-embedding-engineering/embeddings-and-cosine-similarity",
        title: "Embeddings & Cosine Similarity in Practice (Flagship)",
        khmerTitle: "Embeddings និង Cosine Similarity ក្នុងវិស្វកម្ម RAG (Flagship)",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "យល់ពីរបៀប Sentence Transformers បម្លែងអត្ថបទខ្មែរ-អង់គ្លេសទៅជា Normalized Vectors",
          "គណនា Cosine Similarity ការពារ Zero-Vector Edge Case និង Rank Semantic Results",
        ],
        prerequisites: ["Module 05"],
        keyConcepts: ["Dense Embedding", "Cosine Similarity", "L2 Normalization", "Sentence Transformers"],
        labRef: "labs/06-embedding-engineering",
      },
      {
        id: "06-embedding-engineering/similarity-metrics-and-normalization",
        slug: "06-embedding-engineering/similarity-metrics-and-normalization",
        title: "Cosine vs Dot Product vs Euclidean in Vector Stores",
        khmerTitle: "ការជ្រើសរើស Cosine, Dot Product និង Euclidean Distance",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "ផ្គូផ្គង Distance Metric (`<=>`, `<#>`, `<->` ក្នុង pgvector) ទៅនឹង Embedding Model",
          "ជៀសវាង Ranking Bug ពេលប្រើ Dot Product លើ Unnormalized Vectors",
        ],
        prerequisites: ["06-embedding-engineering/embeddings-and-cosine-similarity"],
        keyConcepts: ["Inner Product", "Euclidean L2", "Cosine Distance", "pgvector Operators"],
        labRef: "labs/06-embedding-engineering",
      },
      {
        id: "06-embedding-engineering/multilingual-and-khmer-embeddings",
        slug: "06-embedding-engineering/multilingual-and-khmer-embeddings",
        title: "Multilingual & Khmer Embedding Models",
        khmerTitle: "ការធ្វើ Embeddings សម្រាប់ភាសាខ្មែរ និងពហុភាសា",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "ប្រៀបធៀប `BAAI/bge-m3` និង `multilingual-e5` លើឯកសារខ្មែរ-អង់គ្លេស",
          "សាកល្បង Cross-Lingual Retrieval រវាងសំណួរខ្មែរ និងឯកសារអង់គ្លេស",
        ],
        prerequisites: ["06-embedding-engineering/embeddings-and-cosine-similarity"],
        keyConcepts: ["BGE-M3", "Cross-Lingual Space", "Khmer Unicode", "Batch Encoding"],
        labRef: "labs/06-embedding-engineering",
      },
      {
        id: "06-embedding-engineering/sparse-and-late-interaction-embeddings",
        slug: "06-embedding-engineering/sparse-and-late-interaction-embeddings",
        title: "Sparse (SPLADE) & Late-Interaction (ColBERT)",
        khmerTitle: "Sparse Vectors (SPLADE) និង ColBERT MaxSim",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "ប្រើ Learned Sparse Expansion និង FastEmbed ដើម្បីចាប់យកពាក្យបច្ចេកទេសជាក់លាក់",
          "យល់ពី Multi-Vector Token-Level MaxSim របស់ ColBERT",
        ],
        prerequisites: ["06-embedding-engineering/multilingual-and-khmer-embeddings"],
        keyConcepts: ["SPLADE", "FastEmbed", "ColBERT", "MaxSim"],
        labRef: "labs/06-embedding-engineering",
      },
      {
        id: "06-embedding-engineering/fine-tuning-and-matryoshka-embeddings",
        slug: "06-embedding-engineering/fine-tuning-and-matryoshka-embeddings",
        title: "Fine-Tuning & Matryoshka Embeddings",
        khmerTitle: "ការ Fine-Tune Embeddings និង Matryoshka Dimensions",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "បង្កើត Hard Negatives និង MultipleNegativesRankingLoss ក្នុង Sentence Transformers",
          "កាត់បន្ថយ Dimension (1024 -> 256) ដោយ Matryoshka Embeddings ដើម្បីសន្សំ RAM pgvector",
        ],
        prerequisites: ["06-embedding-engineering/multilingual-and-khmer-embeddings"],
        keyConcepts: ["Contrastive Learning", "Hard Negatives", "MRL", "Embedding Drift"],
        labRef: "labs/06-embedding-engineering",
      },
    ],
  },
  {
    number: "07",
    folder: "07-vector-database-search",
    title: "Vector Database & Search Engineering",
    khmerTitle: "វិស្វកម្ម Vector Database និងការស្វែងរក",
    description:
      "រចនា និងប្រតិបត្តិការ Vector Search កម្រិតផលិតកម្មជាមួយ PostgreSQL + pgvector (HNSW, halfvec, Iterative Scan), Filtered Search និង Qdrant Comparison។",
    estimatedHours: 2.5,
    labFolder: "labs/07-vector-database-search",
    objectives: [
      "យល់ពី HNSW, IVF និង Quantization ដើម្បីលៃតម្រូវ Recall vs Latency",
      "បង្កើត និង Tune pgvector HNSW Indexes (`m`, `ef_construction`, `ef_search`, `halfvec`)",
      "ជៀសវាងអន្ទាក់ Recall Drop ក្នុង Filtered Vector Search និងជ្រើសរើស Store ត្រឹមត្រូវ",
    ],
    prerequisites: ["Module 03", "Module 06"],
    lessons: [
      {
        id: "07-vector-database-search/ann-algorithms-hnsw-ivf",
        slug: "07-vector-database-search/ann-algorithms-hnsw-ivf",
        title: "ANN Algorithms: HNSW, IVF & Quantization",
        khmerTitle: "ក្បួនដោះស្រាយ ANN: HNSW, IVF និង Quantization",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "លៃតម្រូវ HNSW Parameters (`M`, `ef_construction`, `ef_search`) និង Memory Budget",
          "ប្រៀបធៀប FP32, FP16 (`halfvec`) និង Scalar/Product Quantization",
        ],
        prerequisites: ["Module 06"],
        keyConcepts: ["HNSW", "IVF-Flat", "Recall vs Latency", "Quantization"],
        labRef: "labs/07-vector-database-search",
      },
      {
        id: "07-vector-database-search/pgvector-indexes-and-operations",
        slug: "07-vector-database-search/pgvector-indexes-and-operations",
        title: "pgvector HNSW Tuning, halfvec & Iterative Scans",
        khmerTitle: "ការប្រតិបត្តិ pgvector HNSW, halfvec និង Iterative Scans",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "សរសេរ SQL Queries និង `EXPLAIN (ANALYZE, BUFFERS)` សម្រាប់ pgvector HNSW",
          "ប្រើ `hnsw.iterative_scan` ក្នុង pgvector 0.8+ ដើម្បីការពារ Empty Filtered Results",
        ],
        prerequisites: ["07-vector-database-search/ann-algorithms-hnsw-ivf"],
        keyConcepts: ["pgvector", "halfvec", "EXPLAIN ANALYZE", "iterative_scan"],
        labRef: "labs/07-vector-database-search",
      },
      {
        id: "07-vector-database-search/metadata-filtering-and-hybrid-storage",
        slug: "07-vector-database-search/metadata-filtering-and-hybrid-storage",
        title: "Pre-Filtering vs Post-Filtering in Vector Search",
        khmerTitle: "Pre-Filtering ទល់នឹង Post-Filtering ក្នុង Vector DB",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "វិភាគមូលហេតុដែល Post-Filtering ធ្វើឱ្យ Top-K ត្រឡប់មកទទេ",
          "រចនា Composite B-Tree / GIN Indexes រួមជាមួយ Vector Filter Predicates",
        ],
        prerequisites: ["07-vector-database-search/pgvector-indexes-and-operations"],
        keyConcepts: ["Pre-Filtering", "Post-Filtering", "Selectivity", "RBAC Filters"],
        labRef: "labs/07-vector-database-search",
      },
      {
        id: "07-vector-database-search/pgvector-qdrant-and-vector-stores",
        slug: "07-vector-database-search/pgvector-qdrant-and-vector-stores",
        title: "pgvector, Qdrant & Choosing a Vector Store",
        khmerTitle: "ការប្រៀបធៀប pgvector, Qdrant និង Dedicated Vector Stores",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "សម្រេចចិត្តពេលណា PostgreSQL + pgvector គ្រប់គ្រាន់ និងពេលណាត្រូវប្រើ Qdrant",
          "សរសេរ VectorStore Repository Protocol ដើម្បីផ្លាស់ប្តូរ Storage Engine ដោយសុវត្ថិភាព",
        ],
        prerequisites: ["07-vector-database-search/metadata-filtering-and-hybrid-storage"],
        keyConcepts: ["pgvector", "Qdrant", "Repository Protocol", "Operational Complexity"],
        labRef: "labs/07-vector-database-search",
      },
    ],
  },
  {
    number: "08",
    folder: "08-retrieval-reranking",
    title: "Retrieval & Reranking Engineering",
    khmerTitle: "វិស្វកម្ម Retrieval និង Reranking",
    description:
      "បង្កើនគុណភាព Retrieval ដោយរួមបញ្ចូល BM25 / PostgreSQL Full-Text Search, Dense Search, Reciprocal Rank Fusion (RRF) និង Cross-Encoder Reranking។",
    estimatedHours: 2.5,
    labFolder: "labs/08-retrieval-reranking",
    objectives: [
      "អនុវត្ត BM25 និង PostgreSQL `tsvector` Lexical Search សម្រាប់ Exact Keywords/IDs",
      "បញ្ចូល Dense + Lexical Results ដោយប្រើ Reciprocal Rank Fusion (RRF)",
      "ប្រើ Two-Stage Retrieval + Sentence Transformers Cross-Encoder Reranking",
    ],
    prerequisites: ["Module 07: Vector Database & Search Engineering"],
    lessons: [
      {
        id: "08-retrieval-reranking/bm25-and-lexical-retrieval",
        slug: "08-retrieval-reranking/bm25-and-lexical-retrieval",
        title: "BM25, Inverted Indexes & PostgreSQL FTS",
        khmerTitle: "BM25, Inverted Index និង PostgreSQL Full-Text Search",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "យល់ពី BM25 (`k1`, `b`) និង `tsvector`/`ts_rank_cd` ក្នុង PostgreSQL",
          "ដឹងពេលណា Lexical Search ឈ្នះ Vector Search (Product IDs, Error Codes, Names)",
        ],
        prerequisites: ["Module 07"],
        keyConcepts: ["BM25", "Inverted Index", "PostgreSQL FTS", "Term Saturation"],
        labRef: "labs/08-retrieval-reranking",
      },
      {
        id: "08-retrieval-reranking/hybrid-search-and-rrf",
        slug: "08-retrieval-reranking/hybrid-search-and-rrf",
        title: "Hybrid Search & Reciprocal Rank Fusion (RRF)",
        khmerTitle: "Hybrid Search និងរូបមន្ត Reciprocal Rank Fusion",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "គណនា RRF Score ដោយមិនចាំបាច់ Normalize ពិន្ទុដើមរវាង BM25 និង Cosine",
          "សរសេរ Single SQL CTE Query ដែលរួមបញ្ចូល pgvector + FTS + RRF",
        ],
        prerequisites: ["08-retrieval-reranking/bm25-and-lexical-retrieval"],
        keyConcepts: ["Hybrid Retrieval", "RRF Formula", "SQL CTE", "Score Fusion"],
        labRef: "labs/08-retrieval-reranking",
      },
      {
        id: "08-retrieval-reranking/bi-encoders-vs-cross-encoders",
        slug: "08-retrieval-reranking/bi-encoders-vs-cross-encoders",
        title: "Bi-Encoders vs Cross-Encoders Architecture",
        khmerTitle: "ស្ថាបត្យកម្ម Bi-Encoder ទល់នឹង Cross-Encoder",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "ពន្យល់ពី Trade-off រវាង Pre-computed Indexing និង Full Cross-Attention",
          "រចនា Two-Stage Retrieve-then-Rerank Pipeline ដោយគណនា Latency Budget",
        ],
        prerequisites: ["08-retrieval-reranking/hybrid-search-and-rrf"],
        keyConcepts: ["Bi-Encoder", "Cross-Encoder", "Cross-Attention", "Two-Stage Retrieval"],
        labRef: "labs/08-retrieval-reranking",
      },
      {
        id: "08-retrieval-reranking/reranking-and-context-compression",
        slug: "08-retrieval-reranking/reranking-and-context-compression",
        title: "Cross-Encoder Reranking & Precision Tuning",
        khmerTitle: "ការប្រើ Cross-Encoder Reranker និង Precision@K",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "ទាញ Top-30 Candidates មកចម្រោះត្រឹម Top-5 ដោយ `CrossEncoder`",
          "វាស់វែងការកើនឡើងនៃ Precision@5 និង MRR លើទិន្នន័យខ្មែរ-អង់គ្លេស",
        ],
        prerequisites: ["08-retrieval-reranking/bi-encoders-vs-cross-encoders"],
        keyConcepts: ["Cross-Encoder Reranker", "Precision@5", "BGE-Reranker", "Latency Budget"],
        labRef: "labs/08-retrieval-reranking",
      },
    ],
  },
  {
    number: "09",
    folder: "09-rag-pipeline-engineering",
    title: "RAG Pipeline Engineering",
    khmerTitle: "វិស្វកម្ម RAG Pipeline ពេញលេញ",
    description:
      "ផ្គុំគ្រប់ផ្នែកចូលគ្នាដោយប្រើ LangChain, OpenRouter, Sentence Transformers និង PostgreSQL + pgvector ដើម្បីបង្កើត RAG Pipeline ដែលមាន Citations, SSE Streaming និង Failure Diagnostics។",
    estimatedHours: 2.5,
    labFolder: "labs/09-rag-pipeline-engineering",
    objectives: [
      "សាងសង់ End-to-End RAG Pipeline ដោយ LangChain + OpenRouter + pgvector",
      "អនុវត្ត Context Packing, Inline Citations និង Citation Verification",
      "បង្កើត SSE Streaming, Score Thresholds, Safe Abstention និង Root-Cause Diagnostics",
    ],
    prerequisites: ["Module 08: Retrieval & Reranking Engineering"],
    lessons: [
      {
        id: "09-rag-pipeline-engineering/end-to-end-rag-pipeline",
        slug: "09-rag-pipeline-engineering/end-to-end-rag-pipeline",
        title: "End-to-End RAG Pipeline with LangChain & pgvector",
        khmerTitle: "ស្ថាបត្យកម្ម RAG ពេញលេញជាមួយ LangChain និង pgvector",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "តភ្ជាប់ Docling Ingestion, pgvector Retriever និង OpenRouter (`ChatOpenAI`) ក្នុង Python",
          "ផ្ទៀងផ្ទាត់ Input/Output Schema នៃដំណាក់កាលនីមួយៗដោយ Pydantic",
        ],
        prerequisites: ["Module 08"],
        keyConcepts: ["LangChain", "OpenRouter", "pgvector", "Pipeline Trace"],
        labRef: "labs/09-rag-pipeline-engineering",
      },
      {
        id: "09-rag-pipeline-engineering/prompt-augmentation-and-citations",
        slug: "09-rag-pipeline-engineering/prompt-augmentation-and-citations",
        title: "Context Packing & Verified Inline Citations",
        khmerTitle: "ការរៀបចំ Context Prompt និងការផ្ទៀងផ្ទាត់ Citations",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "បង្ការបញ្ហា Lost-in-the-Middle ដោយការរៀបលំដាប់ Chunks",
          "បង្ខំឱ្យ LLM ភ្ជាប់ `[chunk_id]` និងផ្ទៀងផ្ទាត់ Citation Validity ជាកូដ",
        ],
        prerequisites: ["09-rag-pipeline-engineering/end-to-end-rag-pipeline"],
        keyConcepts: ["Lost in the Middle", "Citation Verification", "Context Budget"],
        labRef: "labs/09-rag-pipeline-engineering",
      },
      {
        id: "09-rag-pipeline-engineering/streaming-and-error-handling",
        slug: "09-rag-pipeline-engineering/streaming-and-error-handling",
        title: "FastAPI SSE Streaming, Thresholds & Abstention",
        khmerTitle: "FastAPI SSE Streaming និងការបដិសេធដោយសុវត្ថិភាព",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "កំណត់ Similarity Thresholds និង Fallback Messages នៅពេល Retrieval ខ្សោយ",
          "បញ្ជូន Citations Event មុន Tokens Event តាម FastAPI `StreamingResponse`",
        ],
        prerequisites: ["09-rag-pipeline-engineering/prompt-augmentation-and-citations"],
        keyConcepts: ["SSE Streaming", "Score Threshold", "Graceful Degradation"],
        labRef: "labs/09-rag-pipeline-engineering",
      },
      {
        id: "09-rag-pipeline-engineering/naive-rag-failure-modes",
        slug: "09-rag-pipeline-engineering/naive-rag-failure-modes",
        title: "Diagnosing Naive RAG Failure Modes",
        khmerTitle: "ការវិភាគ និង Debug ចំណុចខ្សោយនៃ Naive RAG",
        status: "Implemented",
        estimatedMinutes: 30,
        objectives: [
          "កំណត់អត្តសញ្ញាណ ៧ ចំណុចបរាជ័យធម្មតារបស់ Naive RAG",
          "បំបែក Retrieval Failure ចេញពី Generation Failure ក្នុង Logs",
        ],
        prerequisites: ["09-rag-pipeline-engineering/streaming-and-error-handling"],
        keyConcepts: ["Missing Top-K", "Wrong Granularity", "Multi-Hop Gap", "Root Cause Analysis"],
        labRef: "labs/09-rag-pipeline-engineering",
      },
    ],
  },
  {
    number: "10",
    folder: "10-advanced-rag-engineering",
    title: "Advanced RAG Engineering",
    khmerTitle: "វិស្វកម្ម Advanced RAG",
    description:
      "ដោះស្រាយសំណួរស្មុគស្មាញតាម Query Transformation (HyDE, Multi-Query), Contextual Compression, GraphRAG / Text-to-SQL និងការប្រៀបធៀប LangChain, LlamaIndex, Haystack និង DSPy។",
    estimatedHours: 3,
    labFolder: "labs/10-advanced-rag-engineering",
    objectives: [
      "បង្កើន Recall ដោយ Conversational Query Rewriting, Multi-Query និង HyDE",
      "អនុវត្ត Contextual Compression និង Parent-Document Retrieval",
      "ប្រៀបធៀប GraphRAG / Text-to-SQL និង Trade-offs រវាង LangChain, LlamaIndex, Haystack និង DSPy",
    ],
    prerequisites: ["Module 09: RAG Pipeline Engineering"],
    lessons: [
      {
        id: "10-advanced-rag-engineering/query-rewriting-and-hyde",
        slug: "10-advanced-rag-engineering/query-rewriting-and-hyde",
        title: "Query Rewriting, Multi-Query & HyDE",
        khmerTitle: "ការសរសេរសំណួរឡើងវិញ Multi-Query និង HyDE",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "ដោះស្រាយ Coreference Resolution ក្នុងការសន្ទនាច្រើនវេន",
          "ប្រើ HyDE និងការពារហានិភ័យ Hallucination លើ Domain Specific Terms",
        ],
        prerequisites: ["Module 09"],
        keyConcepts: ["Query Rewrite", "Sub-query Decomposition", "HyDE", "Multi-Query"],
        labRef: "labs/10-advanced-rag-engineering",
      },
      {
        id: "10-advanced-rag-engineering/contextual-compression-and-parent-retrieval",
        slug: "10-advanced-rag-engineering/contextual-compression-and-parent-retrieval",
        title: "Contextual Compression & Parent-Document Retrieval",
        khmerTitle: "Contextual Compression និង Parent-Document Retrieval",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "កាត់បន្ថយ Noise Tokens មុនបញ្ជូនទៅ LLM ដោយ Extractive/LLM Compression",
          "តភ្ជាប់ Child Chunk Matches ទៅ Parent Section ពេញលេញក្នុង PostgreSQL",
        ],
        prerequisites: ["10-advanced-rag-engineering/query-rewriting-and-hyde"],
        keyConcepts: ["Context Compression", "Parent Retrieval", "Token Efficiency", "Noise Reduction"],
        labRef: "labs/10-advanced-rag-engineering",
      },
      {
        id: "10-advanced-rag-engineering/graph-rag-and-structured-retrieval",
        slug: "10-advanced-rag-engineering/graph-rag-and-structured-retrieval",
        title: "GraphRAG, LightRAG & Text-to-SQL Routing",
        khmerTitle: "GraphRAG, LightRAG និង Text-to-SQL Routing",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "សម្គាល់សំណួរ Global Summarization vs Local Entity Hop vs Tabular Aggregation",
          "រចនា Safe Read-Only Text-to-SQL Tool រួមជាមួយ Graph/Vector Retrieval",
        ],
        prerequisites: ["10-advanced-rag-engineering/contextual-compression-and-parent-retrieval"],
        keyConcepts: ["GraphRAG", "LightRAG", "Text-to-SQL", "Hybrid Architecture"],
        labRef: "labs/10-advanced-rag-engineering",
      },
      {
        id: "10-advanced-rag-engineering/framework-tradeoffs-llamaindex-haystack-dspy",
        slug: "10-advanced-rag-engineering/framework-tradeoffs-llamaindex-haystack-dspy",
        title: "LangChain vs LlamaIndex, Haystack & DSPy",
        khmerTitle: "ការប្រៀបធៀប LangChain, LlamaIndex, Haystack និង DSPy",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "វាយតម្លៃកត្តាបច្ចេកទេសពេលជ្រើសរើស Framework នៅក្នុងក្រុមវិស្វកម្ម",
          "យល់ពី Prompt Compilation របស់ DSPy និង Pipeline Graphs របស់ Haystack",
        ],
        prerequisites: ["10-advanced-rag-engineering/graph-rag-and-structured-retrieval"],
        keyConcepts: ["LlamaIndex", "Haystack", "DSPy", "Abstraction Trade-offs"],
        labRef: "labs/10-advanced-rag-engineering",
      },
    ],
  },
  {
    number: "11",
    folder: "11-agentic-rag-engineering",
    title: "Agentic RAG Engineering",
    khmerTitle: "វិស្វកម្ម Agentic RAG",
    description:
      "សាងសង់ Stateful Agentic Workflows ដោយ LangChain Tools និង LangGraph៖ Query Routing, Corrective RAG (CRAG), Multi-Hop State Loops និង Human-in-the-Loop (HITL)។",
    estimatedHours: 3,
    labFolder: "labs/11-agentic-rag-engineering",
    objectives: [
      "រចនា Tool Calling និង Semantic/LLM Router ឆ្លងកាត់ Vector, SQL និង Web Tools",
      "អនុវត្ត LangGraph Conditional Edges សម្រាប់ Corrective RAG (CRAG) និង Multi-Hop",
      "គ្រប់គ្រង State Persistence, Max-Step Guardrails និង Human-in-the-Loop Interrupts",
    ],
    prerequisites: ["Module 10: Advanced RAG Engineering"],
    lessons: [
      {
        id: "11-agentic-rag-engineering/query-routing-and-intent-classification",
        slug: "11-agentic-rag-engineering/query-routing-and-intent-classification",
        title: "LangChain Tool Calling & Query Routing",
        khmerTitle: "Query Routing និង LangChain Tool Calling",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "បង្កើត Typed `@tool` Definitions និង Structured Router ក្នុង LangChain",
          "ជៀសវាងការហៅ Retrieval លើសំណួរ Conversational ឬ Out-of-Scope",
        ],
        prerequisites: ["Module 10"],
        keyConcepts: ["LangChain Tools", "Semantic Router", "Intent Classification"],
        labRef: "labs/11-agentic-rag-engineering",
      },
      {
        id: "11-agentic-rag-engineering/self-rag-and-crag",
        slug: "11-agentic-rag-engineering/self-rag-and-crag",
        title: "Corrective RAG (CRAG) & Self-RAG in LangGraph",
        khmerTitle: "Corrective RAG (CRAG) និង Self-RAG ជាមួយ LangGraph",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "សរសេរ LangGraph Nodes សម្រាប់ Relevance Grading (Correct / Ambiguous / Incorrect)",
          "ប្រើ Conditional Edges ដើម្បី Rewrite Query ឬ Fallback ដោយស្វ័យប្រវត្តិ",
        ],
        prerequisites: ["11-agentic-rag-engineering/query-routing-and-intent-classification"],
        keyConcepts: ["LangGraph", "CRAG", "Self-RAG", "Conditional Edges"],
        labRef: "labs/11-agentic-rag-engineering",
      },
      {
        id: "11-agentic-rag-engineering/multi-step-iterative-retrieval",
        slug: "11-agentic-rag-engineering/multi-step-iterative-retrieval",
        title: "Multi-Hop Reasoning & State Loop Guardrails",
        khmerTitle: "ការស្វែងរក Multi-Hop និងការការពារ Infinite Loops",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "រចនា `TypedDict` AgentState សម្រាប់ប្រមូល Evidence ឆ្លងកាត់ច្រើន Hop",
          "កំណត់ `max_iterations`, Token Budget និង Stop Conditions ក្នុង LangGraph",
        ],
        prerequisites: ["11-agentic-rag-engineering/self-rag-and-crag"],
        keyConcepts: ["Multi-Hop QA", "LangGraph State", "Loop Guardrails", "IRCoT"],
        labRef: "labs/11-agentic-rag-engineering",
      },
      {
        id: "11-agentic-rag-engineering/memory-and-multi-agent-rag",
        slug: "11-agentic-rag-engineering/memory-and-multi-agent-rag",
        title: "Checkpointing, Memory & Human-in-the-Loop",
        khmerTitle: "State Memory, Checkpointing និង Human-in-the-Loop (HITL)",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "ប្រើ LangGraph Checkpointers (`MemorySaver` / `PostgresSaver`) និង `interrupt()`",
          "សម្រេចចិត្តពេលណា Single-Graph Workflow ល្អជាង Multi-Agent Handoffs",
        ],
        prerequisites: ["11-agentic-rag-engineering/multi-step-iterative-retrieval"],
        keyConcepts: ["Checkpointing", "Human-in-the-Loop", "Episodic Memory", "Planner-Retriever"],
        labRef: "labs/11-agentic-rag-engineering",
      },
    ],
  },
  {
    number: "12",
    folder: "12-rag-evaluation-testing",
    title: "RAG Evaluation & Testing",
    khmerTitle: "ការវាយតម្លៃ និងការធ្វើតេស្តប្រព័ន្ធ RAG",
    description:
      "វាស់វែងគុណភាព Retrieval (Recall@K, MRR, NDCG) និង Generation (Ragas Faithfulness, Answer Relevance), LangSmith Tracing និង Pytest CI Regression Gates។",
    estimatedHours: 2.5,
    labFolder: "labs/12-rag-evaluation-testing",
    objectives: [
      "គណនា Recall@K, Precision@K, MRR និង NDCG@K លើ Bilingual Golden Dataset",
      "អនុវត្ត Ragas Metrics និង LangSmith Evaluation Experiments",
      "ដាក់បញ្ចូល Pytest Evaluation Gates ទៅក្នុង GitHub Actions CI/CD",
    ],
    prerequisites: ["Module 09", "Module 11"],
    lessons: [
      {
        id: "12-rag-evaluation-testing/retrieval-metrics-recall-mrr-ndcg",
        slug: "12-rag-evaluation-testing/retrieval-metrics-recall-mrr-ndcg",
        title: "Retrieval Metrics: Recall@K, MRR & NDCG",
        khmerTitle: "រង្វាស់ Retrieval: Recall@K, MRR និង NDCG",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "គណនា Recall@K, MRR និង NDCG@K ដោយ Python លើ Golden Retrieval Set",
          "ប្រើ Graded Relevance ដើម្បីវាយតម្លៃ Hybrid + Reranker Improvements",
        ],
        prerequisites: ["Module 09"],
        keyConcepts: ["Recall@K", "MRR", "NDCG", "Hit Rate"],
        labRef: "labs/12-rag-evaluation-testing",
      },
      {
        id: "12-rag-evaluation-testing/generation-faithfulness-and-relevance",
        slug: "12-rag-evaluation-testing/generation-faithfulness-and-relevance",
        title: "Ragas, Faithfulness & Context Precision",
        khmerTitle: "Ragas Evaluation: Faithfulness, Context Precision និង Relevance",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "ប្រើ Ragas ដើម្បីវាស់ Faithfulness, Answer Relevancy និង Context Recall",
          "សម្គាល់ចម្លើយដែលត្រឹមត្រូវតាម General Knowledge ប៉ុន្តែមិនផ្អែកលើ Context",
        ],
        prerequisites: ["12-rag-evaluation-testing/retrieval-metrics-recall-mrr-ndcg"],
        keyConcepts: ["Ragas", "Faithfulness", "Context Precision", "Atomic Claims"],
        labRef: "labs/12-rag-evaluation-testing",
      },
      {
        id: "12-rag-evaluation-testing/golden-datasets-and-synthetic-eval",
        slug: "12-rag-evaluation-testing/golden-datasets-and-synthetic-eval",
        title: "Golden Datasets, LangSmith & LLM-as-a-Judge",
        khmerTitle: "Golden Dataset, LangSmith Datasets និង LLM-as-a-Judge",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "រចនា Golden Test Cases ខ្មែរ-អង់គ្លេស (រួមទាំង Unanswerable & Adversarial cases)",
          "រត់ Experiments ក្នុង LangSmith និងការពារ Position/Verbosity Bias",
        ],
        prerequisites: ["12-rag-evaluation-testing/generation-faithfulness-and-relevance"],
        keyConcepts: ["Golden Set", "LangSmith", "Judge Calibration", "Negative Cases"],
        labRef: "labs/12-rag-evaluation-testing",
      },
      {
        id: "12-rag-evaluation-testing/ci-regression-testing-for-rag",
        slug: "12-rag-evaluation-testing/ci-regression-testing-for-rag",
        title: "Pytest & GitHub Actions CI Regression Gates",
        khmerTitle: "Regression Testing ស្វ័យប្រវត្តិក្នុង Pytest និង GitHub Actions",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "សរសេរ Deterministic Pytest Suites សម្រាប់ Chunking, Filtering និង Retrieval Thresholds",
          "បង្កើត GitHub Actions Workflow ទប់ស្កាត់ PR ដែលធ្វើឱ្យ Recall ឬ Faithfulness ធ្លាក់ចុះ",
        ],
        prerequisites: ["12-rag-evaluation-testing/golden-datasets-and-synthetic-eval"],
        keyConcepts: ["Pytest", "GitHub Actions", "Regression Gate", "Eval Harness"],
        labRef: "labs/12-rag-evaluation-testing",
      },
    ],
  },
  {
    number: "13",
    folder: "13-fullstack-rag-engineering",
    title: "Full-Stack RAG Engineering",
    khmerTitle: "វិស្វកម្ម Full-Stack RAG (Next.js + FastAPI)",
    description:
      "សាងសង់ Frontend ផលិតកម្មជាមួយ Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, React Hook Form, Zod, SSE Citations និង Knowledge Base Admin RBAC។",
    estimatedHours: 3,
    labFolder: "labs/13-fullstack-rag-engineering",
    objectives: [
      "បង្កើត RAG Chat UI ជាមួយ Next.js, Tailwind CSS និង shadcn/ui Components",
      "ភ្ជាប់ FastAPI APIs ដោយប្រើ TanStack Query, React Hook Form និង Zod Validation",
      "អនុវត្ត Streaming Citations, Chat History, Feedback និង Admin Draft/Publish RBAC",
    ],
    prerequisites: ["Module 02", "Module 09"],
    lessons: [
      {
        id: "13-fullstack-rag-engineering/nextjs-shadcn-and-rag-ui",
        slug: "13-fullstack-rag-engineering/nextjs-shadcn-and-rag-ui",
        title: "Next.js, React, Tailwind & shadcn/ui Chat UI",
        khmerTitle: "ការរចនា Chat UI ជាមួយ Next.js, Tailwind និង shadcn/ui",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "បង្កើត Accessible Chat Layout, Loading Skeletons, Error States និង Khmer Typography",
          "ប្រើ shadcn/ui (`Button`, `Card`, `Badge`, `Sheet`) ជាមួយ Clean Component Boundaries",
        ],
        prerequisites: ["Module 09"],
        keyConcepts: ["Next.js App Router", "shadcn/ui", "Tailwind CSS", "UI State Completeness"],
        labRef: "labs/13-fullstack-rag-engineering",
      },
      {
        id: "13-fullstack-rag-engineering/tanstack-query-forms-and-zod",
        slug: "13-fullstack-rag-engineering/tanstack-query-forms-and-zod",
        title: "TanStack Query, React Hook Form & Zod Contracts",
        khmerTitle: "TanStack Query, React Hook Form និង Zod Schema Validation",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "ផ្ទៀងផ្ទាត់ Request/Response Contracts រវាង TypeScript និង FastAPI ដោយ Zod",
          "ប្រើ TanStack Query (`useQuery`, `useMutation`) និង React Hook Form សម្រាប់ Document Upload & Search",
        ],
        prerequisites: ["13-fullstack-rag-engineering/nextjs-shadcn-and-rag-ui"],
        keyConcepts: ["TanStack Query", "React Hook Form", "Zod", "Type-Safe API Client"],
        labRef: "labs/13-fullstack-rag-engineering",
      },
      {
        id: "13-fullstack-rag-engineering/streaming-citations-and-chat-history",
        slug: "13-fullstack-rag-engineering/streaming-citations-and-chat-history",
        title: "SSE Streaming, Source Citations & Chat History",
        khmerTitle: "SSE Streaming ចម្លើយ, Source Citation Drawer និង Chat History",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "Parse `text/event-stream` (`citations`, `token`, `done`) នៅក្នុង React Client",
          "បង្ហាញ Clickable Inline Citations ភ្ជាប់ទៅ Document Snippet និង Persistent Chat History",
        ],
        prerequisites: ["13-fullstack-rag-engineering/tanstack-query-forms-and-zod"],
        keyConcepts: ["ReadableStream SSE", "Citation Drawer", "Chat Persistence", "Feedback Buttons"],
        labRef: "labs/13-fullstack-rag-engineering",
      },
      {
        id: "13-fullstack-rag-engineering/admin-kb-workflow-and-rbac",
        slug: "13-fullstack-rag-engineering/admin-kb-workflow-and-rbac",
        title: "Admin Knowledge Base, Draft/Publish & RBAC UI",
        khmerTitle: "Admin Knowledge Base, Draft/Publish Workflow និង RBAC",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "បង្កើត Knowledge Review Dashboard សម្រាប់ Inspect Chunks, Approve/Publish និង Unpublish",
          "ការពារ Routes និង UI Controls តាម Role (`viewer`, `editor`, `admin`) ដោយភ្ជាប់ Backend JWT/RBAC",
        ],
        prerequisites: ["13-fullstack-rag-engineering/streaming-citations-and-chat-history"],
        keyConcepts: ["RBAC", "Draft/Publish Gate", "Knowledge Gaps UI", "Audit Trail"],
        labRef: "labs/13-fullstack-rag-engineering",
      },
    ],
  },
  {
    number: "14",
    folder: "14-production-rag-engineering",
    title: "Production RAG Engineering",
    khmerTitle: "វិស្វកម្ម RAG កម្រិតផលិតកម្ម (Production)",
    description:
      "ដាក់ប្រព័ន្ធ RAG ទៅ Production ដោយសុវត្ថិភាព និងស្ថិរភាព៖ Redis Caching, Document ACLs & Security, OpenTelemetry + Prometheus + Grafana + LangSmith, Docker Compose, Nginx និង GitHub Actions។",
    estimatedHours: 4,
    labFolder: "labs/14-production-rag-engineering",
    objectives: [
      "ការពារ Tenant/Role ACLs, PII Redaction និង Indirect Prompt Injection",
      "ប្រើ OpenTelemetry, Prometheus, Grafana និង LangSmith សម្រាប់ Full Observability",
      "Deploy ដោយ Docker Compose, Nginx Reverse Proxy, Linux Hardening និង Zero-Downtime Re-Indexing",
    ],
    prerequisites: ["Module 12", "Module 13"],
    lessons: [
      {
        id: "14-production-rag-engineering/latency-caching-and-cost-optimization",
        slug: "14-production-rag-engineering/latency-caching-and-cost-optimization",
        title: "Latency Budgets, Redis Semantic Caching & Cost",
        khmerTitle: "ការបង្កើនល្បឿន, Redis Caching និងការគ្រប់គ្រងថ្លៃដើម",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "បំបែក Latency Budget (Embedding + pgvector + Rerank + OpenRouter TTFT)",
          "អនុវត្ត Redis Cache ដែលគោរព Permission Boundaries (`tenant_id` + `roles`)",
        ],
        prerequisites: ["Module 12"],
        keyConcepts: ["TTFT", "Redis Cache", "Embedding Batching", "P95 Latency"],
        labRef: "labs/14-production-rag-engineering",
      },
      {
        id: "14-production-rag-engineering/security-pii-and-acl-filtering",
        slug: "14-production-rag-engineering/security-pii-and-acl-filtering",
        title: "Document ACLs, PII & Prompt Injection Defense",
        khmerTitle: "សុវត្ថិភាព: Document ACLs, PII និង Prompt Injection",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "អនុវត្ត Tenant និង Role Filtering នៅកម្រិត SQL/pgvector Query ជានិច្ច",
          "ការពារ Indirect Prompt Injection និង Redact PII មុនបញ្ជូនទៅ Logs/LLM",
        ],
        prerequisites: ["14-production-rag-engineering/latency-caching-and-cost-optimization"],
        keyConcepts: ["ACL Enforcement", "Indirect Injection", "PII Redaction", "Multi-Tenancy"],
        labRef: "labs/14-production-rag-engineering",
      },
      {
        id: "14-production-rag-engineering/observability-tracing-and-feedback",
        slug: "14-production-rag-engineering/observability-tracing-and-feedback",
        title: "OpenTelemetry, Prometheus, Grafana & LangSmith",
        khmerTitle: "Observability: OpenTelemetry, Prometheus, Grafana និង LangSmith",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "បញ្ចេញ OpenTelemetry Traces និង Prometheus Metrics (`/metrics`) ពី FastAPI",
          "រចនា Grafana Dashboards (P95 Latency, Error Rate, Cache Hit) និង Feedback Flywheel",
        ],
        prerequisites: ["14-production-rag-engineering/security-pii-and-acl-filtering"],
        keyConcepts: ["OpenTelemetry", "Prometheus", "Grafana", "LangSmith"],
        labRef: "labs/14-production-rag-engineering",
      },
      {
        id: "14-production-rag-engineering/scaling-index-updates-and-slas",
        slug: "14-production-rag-engineering/scaling-index-updates-and-slas",
        title: "Zero-Downtime Re-Indexing & SLAs",
        khmerTitle: "Zero-Downtime Re-Indexing និងការគ្រប់គ្រង Scale",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "អនុវត្ត Blue-Green Index Versioning នៅពេលផ្លាស់ប្តូរ Embedding Model",
          "រចនា Rate Limiting, Circuit Breakers និង OpenRouter Model Failover",
        ],
        prerequisites: ["14-production-rag-engineering/observability-tracing-and-feedback"],
        keyConcepts: ["Blue-Green Indexing", "Version Swap", "Circuit Breaker", "SLA"],
        labRef: "labs/14-production-rag-engineering",
      },
      {
        id: "14-production-rag-engineering/docker-nginx-and-ci-cd",
        slug: "14-production-rag-engineering/docker-nginx-and-ci-cd",
        title: "Docker, Docker Compose, Nginx & GitHub Actions",
        khmerTitle: "ការ Deploy ជាមួយ Docker Compose, Nginx និង GitHub Actions",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "សរសេរ Multi-Stage Dockerfiles សម្រាប់ FastAPI + uv និង Next.js Standalone",
          "កំណត់ Nginx Reverse Proxy (SSE buffering off, TLS, Rate limit) និង CI/CD Pipeline",
        ],
        prerequisites: ["14-production-rag-engineering/scaling-index-updates-and-slas"],
        keyConcepts: ["Docker Compose", "Nginx", "GitHub Actions", "Linux Deployment"],
        labRef: "labs/14-production-rag-engineering",
      },
      {
        id: "14-production-rag-engineering/end-to-end-rag-system-architecture",
        slug: "14-production-rag-engineering/end-to-end-rag-system-architecture",
        title: "End-to-End Enterprise RAG System Architecture",
        khmerTitle: "ស្ថាបត្យកម្មពេញលេញនៃ Enterprise FAQ RAG System",
        status: "Implemented",
        estimatedMinutes: 60,
        objectives: [
          "រចនា Modular Monolith + Celery/Redis Async Ingestion និង Sync Retrieval",
          "សាងសង់ PostgreSQL + pgvector 12-table schema ជាមួយ HNSW, FTS និង versioning",
          "ជ្រើសរើស Deterministic FAQ RAG Pipeline ធៀបនឹង Agentic RAG",
        ],
        prerequisites: ["14-production-rag-engineering/docker-nginx-and-ci-cd"],
        keyConcepts: ["Modular Monolith", "Docling", "pgvector", "Celery + Redis", "Deterministic RAG"],
        labRef: "labs/14-production-rag-engineering",
      },
    ],
  },
  {
    number: "15",
    folder: "15-enterprise-rag-capstone",
    title: "Enterprise RAG Capstone",
    khmerTitle: "គម្រោងផលិតកម្មកម្រិតសហគ្រាស (Portfolio Capstones)",
    description:
      "អនុវត្តគម្រោង Portfolio ទាំង ៣ (Document Intelligence RAG, Enterprise Customer FAQ RAG និង Agentic RAG Platform) ជាមួយ Specs, Ingestion, Hybrid Rerank, Eval និង Docker Hardening។",
    estimatedHours: 4,
    labFolder: "labs/15-enterprise-rag-capstone",
    objectives: [
      "សាងសង់ Project 1 (Document Intelligence RAG) ជាមួយ Docling + HybridChunker + pgvector",
      "សាងសង់ Project 2 (Enterprise Customer FAQ RAG) ជាមួយ FastAPI + Next.js + RBAC + Draft/Publish",
      "សាងសង់ Project 3 (Agentic RAG Platform) ជាមួយ LangGraph + HITL + Eval + Observability",
    ],
    prerequisites: ["Module 01–14"],
    lessons: [
      {
        id: "15-enterprise-rag-capstone/capstone-architecture-and-spec",
        slug: "15-enterprise-rag-capstone/capstone-architecture-and-spec",
        title: "Capstone Spec & 3 Portfolio Projects Blueprint",
        khmerTitle: "លក្ខណៈបច្ចេកទេស និងផែនទី Portfolio Projects ទាំង ៣",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "កំណត់ Non-Functional Requirements (SLA, Security, Bilingual Khmer-English)",
          "គូស Data Flow និង Trust Boundaries សម្រាប់ Portfolio Projects ទាំង ៣",
        ],
        prerequisites: ["Module 14"],
        keyConcepts: ["ADR", "Threat Model", "Acceptance Criteria", "Portfolio Architecture"],
        labRef: "labs/15-enterprise-rag-capstone",
      },
      {
        id: "15-enterprise-rag-capstone/capstone-ingestion-and-acl-index",
        slug: "15-enterprise-rag-capstone/capstone-ingestion-and-acl-index",
        title: "Project 1 & 2: Ingestion, Docling & ACL Index",
        khmerTitle: "ការសាងសង់ Docling Ingestion Pipeline និង Permissioned Index",
        status: "Implemented",
        estimatedMinutes: 60,
        objectives: [
          "អនុវត្ត Incremental Docling Parsing, HybridChunker និង Role-Based Metadata Tagging",
          "ផ្ទៀងផ្ទាត់ថា Unauthorized Users មិនអាចទាញឯកសារសម្ងាត់ ឬ Draft បាន",
        ],
        prerequisites: ["15-enterprise-rag-capstone/capstone-architecture-and-spec"],
        keyConcepts: ["Docling", "HybridChunker", "ACL Verification", "Draft/Publish"],
        labRef: "labs/15-enterprise-rag-capstone",
      },
      {
        id: "15-enterprise-rag-capstone/capstone-hybrid-rerank-and-eval",
        slug: "15-enterprise-rag-capstone/capstone-hybrid-rerank-and-eval",
        title: "Project 2 & 3: Hybrid Reranking, LangGraph & Eval",
        khmerTitle: "Hybrid + Reranking, LangGraph Agentic Flow និង Ragas Benchmark",
        status: "Implemented",
        estimatedMinutes: 60,
        objectives: [
          "ប្រៀបធៀប Naive RAG ទល់នឹង Hybrid + Cross-Encoder Rerank លើ Golden Set",
          "អនុវត្ត LangGraph Conditional Retrieval + Human-in-the-Loop Tool Execution",
        ],
        prerequisites: ["15-enterprise-rag-capstone/capstone-ingestion-and-acl-index"],
        keyConcepts: ["A/B Benchmark", "RRF + Rerank", "LangGraph HITL", "Ragas Gate"],
        labRef: "labs/15-enterprise-rag-capstone",
      },
      {
        id: "15-enterprise-rag-capstone/capstone-deployment-and-review",
        slug: "15-enterprise-rag-capstone/capstone-deployment-and-review",
        title: "Production Hardening, Monitoring & Launch Review",
        khmerTitle: "ការត្រួតពិនិត្យ Production Readiness និង Observability Review",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "រៀបចំ Prometheus + Grafana Dashboards, Runbooks និង Incident Playbook",
          "ឆ្លងកាត់ Production Readiness Checklist សម្រាប់ Enterprise Deployment",
        ],
        prerequisites: ["15-enterprise-rag-capstone/capstone-hybrid-rerank-and-eval"],
        keyConcepts: ["Runbook", "Prometheus/Grafana", "Load Testing", "Post-Launch Review"],
        labRef: "labs/15-enterprise-rag-capstone",
      },
      {
        id: "15-enterprise-rag-capstone/enterprise-rag-project-structure",
        slug: "15-enterprise-rag-capstone/enterprise-rag-project-structure",
        title: "Monorepo Structure & Full-Stack Implementation Guide",
        khmerTitle: "រចនាសម្ព័ន្ធ Monorepo, FastAPI Layers, Next.js UI និង Docker Stack",
        status: "Implemented",
        estimatedMinutes: 60,
        objectives: [
          "រៀបចំ Monorepo (`apps/web`, `apps/api`, `infrastructure/`) ជាមួយ Dependency Direction ច្បាស់",
          "ផ្ទៀងផ្ទាត់ Codebase ពិតក្នុង `projects/` ទាំង ៣ និងដំណើរការ Test Suites",
        ],
        prerequisites: ["14-production-rag-engineering/end-to-end-rag-system-architecture", "15-enterprise-rag-capstone/capstone-architecture-and-spec"],
        keyConcepts: ["Monorepo", "FastAPI Layers", "Next.js + shadcn/ui", "Docker Compose"],
        labRef: "labs/15-enterprise-rag-capstone",
      },
    ],
  },
];

export const APPENDIX_MODULES: readonly CurriculumModule[] = [
  {
    number: "A",
    folder: "appendices",
    title: "Optional Appendices & AI Specializations",
    khmerTitle: "ឧបសម្ព័ន្ធគណិតវិទ្យា និងឯកទេស AI កម្រិតខ្ពស់ (Optional)",
    description:
      "ឯកសារជំនួយសម្រាប់អ្នកចង់ស៊ីជម្រៅលើ Linear Algebra Proofs, PCA/UMAP Projection, Multimodal ColPali, RAFT Fine-Tuning និងការស្រាវជ្រាវ RAG ទំនើប។",
    estimatedHours: 4,
    isAppendix: true,
    objectives: [
      "សិក្សាមូលដ្ឋានគណិតវិទ្យា Vectors, Norms, Matrix Multiplication និង High-Dimensional Geometry",
      "ស្វែងយល់ពី Multimodal RAG (ColPali), RAFT Generator Fine-Tuning និង Long-Context Caching",
    ],
    prerequisites: ["Core Modules 01–09 (Recommended)"],
    lessons: [
      {
        id: "appendices/vectors-and-linear-algebra",
        slug: "appendices/vectors-and-linear-algebra",
        title: "Appendix A1: Vectors, Norms & Linear Algebra",
        khmerTitle: "ឧបសម្ព័ន្ធ A1៖ វ៉ិចទ័រ, L2 Norms និង Linear Algebra",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "តំណាងទិន្នន័យជាវ៉ិចទ័រក្នុង ℝ^d និងគណនាប្រវែង L1/L2 ដោយ Matrix Multiplication",
        ],
        prerequisites: ["High school algebra"],
        keyConcepts: ["Vector Space", "L2 Norm", "Dot Product", "Matrix Multiplication"],
      },
      {
        id: "appendices/dimensionality-reduction-and-projection",
        slug: "appendices/dimensionality-reduction-and-projection",
        title: "Appendix A2: High-Dimensional Geometry, PCA & UMAP",
        khmerTitle: "ឧបសម្ព័ន្ធ A2៖ ធរណីមាត្រវិមាត្រខ្ពស់, PCA និង UMAP",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "យល់ពី Curse of Dimensionality និងប្រើ PCA/UMAP ដើម្បីមើល Cluster ដោយមិនយល់ច្រឡំ",
        ],
        prerequisites: ["appendices/vectors-and-linear-algebra"],
        keyConcepts: ["Curse of Dimensionality", "PCA", "UMAP", "Projection Distortion"],
      },
      {
        id: "appendices/multimodal-rag-images-and-tables",
        slug: "appendices/multimodal-rag-images-and-tables",
        title: "Specialization B1: Multimodal RAG & ColPali",
        khmerTitle: "ឯកទេស B1៖ Multimodal RAG (Vision Encoders & ColPali)",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "ប្រៀបធៀប Image-Captioning Pipeline ទល់នឹង Visual Page Retrieval (ColPali)",
        ],
        prerequisites: ["Module 06", "Module 09"],
        keyConcepts: ["Vision Encoders", "ColPali", "Multimodal Grounding"],
      },
      {
        id: "appendices/fine-tuning-generators-for-rag",
        slug: "appendices/fine-tuning-generators-for-rag",
        title: "Specialization B2: RAFT (Retrieval-Aware Fine-Tuning)",
        khmerTitle: "ឯកទេស B2៖ RAFT និងការ Fine-Tune Generator",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "បង្កើត Training Data ដែលមាន Oracle + Distractor Documents សម្រាប់បង្កើនភាពធន់",
        ],
        prerequisites: ["Module 12"],
        keyConcepts: ["RAFT", "Distractor Robustness", "Chain-of-Thought Grounding"],
      },
      {
        id: "appendices/long-context-models-vs-rag-frontiers",
        slug: "appendices/long-context-models-vs-rag-frontiers",
        title: "Specialization B3: Long-Context Caching & Context Engineering",
        khmerTitle: "ឯកទេស B3៖ Long Context, Prompt Caching និង RAG",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "វិភាគ Hybrid Long-Context + Retrieval និងសេដ្ឋកិច្ចនៃ Prefix Caching",
        ],
        prerequisites: ["Module 14"],
        keyConcepts: ["Context Caching", "Context Rot", "Hybrid Memory"],
      },
      {
        id: "appendices/research-frontiers-and-reading-list",
        slug: "appendices/research-frontiers-and-reading-list",
        title: "Specialization B4: Research Frontiers & Reading List",
        khmerTitle: "ឯកទេស B4៖ ទិសដៅស្រាវជ្រាវ និងឯកសារយោងសំខាន់ៗ",
        status: "Implemented",
        estimatedMinutes: 30,
        objectives: [
          "សង្ខេប Paper ស្នូលៗពី Lewis et al. (2020) ដល់ Active Retrieval & GraphRAG",
        ],
        prerequisites: ["Module 15"],
        keyConcepts: ["Primary Literature", "Benchmarks (BEIR/MTEB)", "Continuous Learning"],
      },
    ],
  },
];

export interface CourseProgressSummary {
  totalModules: number;
  totalLessons: number;
  appendixLessons: number;
  implementedLessons: number;
  inProgressLessons: number;
  plannedLessons: number;
  userCompletedLessons: number;
  totalEstimatedHours: number;
}

export function getAllModules(): CurriculumModule[] {
  return [...CURRICULUM_MODULES, ...APPENDIX_MODULES];
}

export function getAllLessons(includeAppendices = true): CurriculumLesson[] {
  const modules = includeAppendices ? getAllModules() : CURRICULUM_MODULES;
  return modules.flatMap((mod) => mod.lessons);
}

export function findLessonByUrl(url: string): CurriculumLesson | undefined {
  let normalized = url.replace(/^\/docs\/?/, "").replace(/\/$/, "");
  const redirected = LEGACY_DOCS_REDIRECTS[normalized];
  if (redirected) {
    normalized = redirected.replace(/^\/docs\/?/, "").replace(/\/$/, "");
  }
  return getAllLessons(true).find((lesson) => lesson.slug === normalized);
}

export function resolveLessonStatus(
  lesson: CurriculumLesson,
  completedIds: ReadonlySet<string>
): LessonStatus {
  // Never mark unimplemented/planned lessons as completed even if stale storage exists
  if (lesson.status === "Implemented" && completedIds.has(lesson.id)) {
    return "Completed";
  }
  return lesson.status;
}

export function computeCourseProgress(
  completedIds: ReadonlySet<string> = new Set()
): CourseProgressSummary {
  const coreLessons = getAllLessons(false);
  const appendixLessons = APPENDIX_MODULES.flatMap((m) => m.lessons);
  let implementedLessons = 0;
  let inProgressLessons = 0;
  let plannedLessons = 0;
  let userCompletedLessons = 0;

  for (const lesson of coreLessons) {
    if (lesson.status === "Implemented") {
      implementedLessons += 1;
      if (completedIds.has(lesson.id)) {
        userCompletedLessons += 1;
      }
    } else if (lesson.status === "In Progress") {
      inProgressLessons += 1;
    } else {
      plannedLessons += 1;
    }
  }

  const totalMinutes = coreLessons.reduce((sum, l) => sum + l.estimatedMinutes, 0);

  return {
    totalModules: CURRICULUM_MODULES.length,
    totalLessons: coreLessons.length,
    appendixLessons: appendixLessons.length,
    implementedLessons,
    inProgressLessons,
    plannedLessons,
    userCompletedLessons,
    totalEstimatedHours: Math.round((totalMinutes / 60) * 10) / 10,
  };
}
