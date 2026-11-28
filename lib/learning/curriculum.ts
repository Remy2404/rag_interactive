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
}

export const CURRICULUM_MODULES: readonly CurriculumModule[] = [
  {
    number: "01",
    folder: "01-ai-fundamentals",
    title: "AI & LLM Fundamentals",
    khmerTitle: "មូលដ្ឋានគ្រឹះ AI និង Large Language Models",
    description:
      "យល់ដឹងពីរបៀបដែល LLM ដំណើរការ ដែនកំណត់ Context Window បញ្ហា Hallucination និងមូលហេតុដែល RAG ចាំបាច់សម្រាប់កម្មវិធីពិតប្រាកដ។",
    estimatedHours: 2,
    objectives: [
      "ពន្យល់យន្តការ Next-Token Prediction និង Context Window របស់ LLM",
      "វិភាគភាពខុសគ្នារវាង Tokenization ភាសាអង់គ្លេស និងភាសាខ្មែរ",
      "ប្រៀបធៀប Prompting, Fine-Tuning និង RAG ក្នុងការសម្រេចចិត្តស្ថាបត្យកម្ម",
    ],
    prerequisites: ["ចំណេះដឹងសរសេរកម្មវិធីមូលដ្ឋាន (Python)", "ការប្រើប្រាស់ JSON និង HTTP APIs"],
    lessons: [
      {
        id: "01-ai-fundamentals/how-llms-work",
        slug: "01-ai-fundamentals/how-llms-work",
        title: "How LLMs Generate Text & Context Windows",
        khmerTitle: "របៀបដែល LLM បង្កើតអត្ថបទ និង Context Windows",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "យល់ពី Autoregressive Token Generation និង Temperature/Top-p",
          "ដឹងពីដែនកំណត់នៃ Parametric Memory ក្នុង Model weights",
        ],
        prerequisites: ["Python basics"],
        keyConcepts: ["Transformer Decoder", "Context Window", "Parametric Knowledge", "KV Cache"],
      },
      {
        id: "01-ai-fundamentals/tokenization-and-context-limits",
        slug: "01-ai-fundamentals/tokenization-and-context-limits",
        title: "Tokenization, BPE & Multilingual Context Limits",
        khmerTitle: "Tokenization, Byte Pair Encoding និងដែនកំណត់បរិបទ",
        status: "Implemented",
        estimatedMinutes: 30,
        objectives: [
          "បង្ហាញពីរបៀប Subword Tokenizers បំបែកពាក្យអង់គ្លេស និងអក្សរខ្មែរ",
          "គណនា Token Budget និងថ្លៃដើម API មុនបញ្ជូន Context",
        ],
        prerequisites: ["01-ai-fundamentals/how-llms-work"],
        keyConcepts: ["BPE", "UTF-8 Bytes", "Token Fertility", "Context Budget"],
      },
      {
        id: "01-ai-fundamentals/prompting-and-hallucinations",
        slug: "01-ai-fundamentals/prompting-and-hallucinations",
        title: "Prompt Grounding & Why LLMs Hallucinate",
        khmerTitle: "ការរចនា Prompt និងមូលហេតុដែល LLM Hallucinate",
        status: "Implemented",
        estimatedMinutes: 30,
        objectives: [
          "បែងចែករវាង Intrinsic និង Extrinsic Hallucinations",
          "សរសេរ Grounding System Prompts ដែលបង្ខំឱ្យឆ្លើយផ្អែកលើភស្តុតាង",
        ],
        prerequisites: ["01-ai-fundamentals/how-llms-work"],
        keyConcepts: ["Hallucination", "System Prompting", "Abstention", "Citation Grounding"],
      },
      {
        id: "01-ai-fundamentals/why-rag-exists",
        slug: "01-ai-fundamentals/why-rag-exists",
        title: "Fine-Tuning vs Long Context vs RAG",
        khmerTitle: "Fine-Tuning ទល់នឹង Long Context ទល់នឹង RAG",
        status: "Implemented",
        estimatedMinutes: 25,
        objectives: [
          "វាយតម្លៃ Trade-offs រវាង Latency, Cost, Freshness និង Access Control",
          "ជ្រើសរើស RAG នៅពេលទិន្នន័យផ្លាស់ប្តូរញឹកញាប់ ឬត្រូវការសិទ្ធិចូលប្រើ",
        ],
        prerequisites: ["01-ai-fundamentals/prompting-and-hallucinations"],
        keyConcepts: ["RAG vs Fine-Tuning", "Data Freshness", "Context Rot", "Attribution"],
      },
    ],
  },
  {
    number: "02",
    folder: "02-mathematics",
    title: "Mathematics for RAG",
    khmerTitle: "គណិតវិទ្យាសម្រាប់ RAG",
    description:
      "ស្វែងយល់ពី Linear Algebra, Vector Geometry, Cosine Similarity, Normalization និងការបំប្លែងវិមាត្រខ្ពស់ដែលជាឆ្អឹងខ្នងនៃ Semantic Search។",
    estimatedHours: 2.5,
    objectives: [
      "គណនា Dot Product, L2 Norm, Cosine Similarity និង Euclidean Distance ដោយដៃ និង NumPy",
      "បកស្រាយអត្ថន័យធរណីមាត្រនៃមុំរវាងវ៉ិចទ័រ និង Unit Sphere",
      "យល់ពីលក្ខណៈពិសេសនៃ High-Dimensional Vector Spaces",
    ],
    prerequisites: ["ពិជគណិតថ្នាក់វិទ្យាល័យ", "Module 01: AI & LLM Fundamentals"],
    lessons: [
      {
        id: "02-mathematics/vectors-and-linear-algebra",
        slug: "02-mathematics/vectors-and-linear-algebra",
        title: "Vectors, Norms & Dot Products",
        khmerTitle: "វ៉ិចទ័រ, L2 Norms និង Dot Products",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "តំណាងទិន្នន័យជាវ៉ិចទ័រក្នុង ℝ^d និងគណនាប្រវែង L1/L2",
          "ប្រើ Matrix Multiplication ដើម្បីគណនា Similarity ក្នុង Batch",
        ],
        prerequisites: ["Module 01"],
        keyConcepts: ["Vector Space", "L2 Norm", "Dot Product", "Matrix Multiplication"],
      },
      {
        id: "02-mathematics/embeddings-and-cosine-similarity",
        slug: "02-mathematics/embeddings-and-cosine-similarity",
        title: "Embeddings និង Cosine Similarity",
        khmerTitle: "Embeddings និង Cosine Similarity (Flagship)",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "ពន្យល់ពីរបៀប Vector Embeddings ចាប់យកអត្ថន័យ Semantic",
          "គណនា Cosine Similarity, Angle θ និងការពារ Zero Vector Edge Case",
          "អនុវត្ត Semantic Ranking ដោយ Pure Python និង Sentence Transformers",
        ],
        prerequisites: ["ពិជគណិតមូលដ្ឋាន", "Python 3.10+"],
        keyConcepts: ["Dense Embedding", "Cosine Similarity", "Unit Vector", "L2 Normalization"],
      },
      {
        id: "02-mathematics/similarity-metrics-and-normalization",
        slug: "02-mathematics/similarity-metrics-and-normalization",
        title: "Cosine vs Dot Product vs Euclidean Distance",
        khmerTitle: "ការប្រៀបធៀប Cosine, Dot Product និង Euclidean",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "បង្ហាញសមភាពគណិតវិទ្យាលើ Unit-Normalized Vectors",
          "ជ្រើសរើស Distance Metric ត្រឹមត្រូវតាម Embedding Model Specification",
        ],
        prerequisites: ["02-mathematics/embeddings-and-cosine-similarity"],
        keyConcepts: ["Inner Product", "Euclidean L2", "Cosine Distance", "Scale Invariance"],
      },
      {
        id: "02-mathematics/dimensionality-reduction-and-projection",
        slug: "02-mathematics/dimensionality-reduction-and-projection",
        title: "High-Dimensional Geometry, PCA & UMAP",
        khmerTitle: "ធរណីមាត្រវិមាត្រខ្ពស់, PCA និង UMAP",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "យល់ពី Curse of Dimensionality និង Concentration of Measure",
          "ប្រើ PCA/UMAP ដើម្បីមើល Cluster ដោយមិនយល់ច្រឡំពី Distortion",
        ],
        prerequisites: ["02-mathematics/similarity-metrics-and-normalization"],
        keyConcepts: ["Curse of Dimensionality", "PCA", "UMAP", "Projection Distortion"],
      },
    ],
  },
  {
    number: "03",
    folder: "03-embedding-engineering",
    title: "Embedding Engineering",
    khmerTitle: "វិស្វកម្ម Embedding",
    description:
      "សិក្សាពីស្ថាបត្យកម្ម Encoder Models, ការគាំទ្រភាសាខ្មែរ/ពហុភាសា, Sparse + Late Interaction Models និងការ Fine-Tune Embeddings។",
    estimatedHours: 2.5,
    objectives: [
      "បែងចែកភាពខុសគ្នារវាង Bi-Encoders, Cross-Encoders និង ColBERT",
      "ជ្រើសរើស និងវាយតម្លៃ Multilingual Models សម្រាប់អត្ថបទខ្មែរ-អង់គ្លេស",
      "ប្រើប្រាស់ Matryoshka Embeddings ដើម្បីកាត់បន្ថយ Storage និង Latency",
    ],
    prerequisites: ["Module 02: Mathematics for RAG"],
    lessons: [
      {
        id: "03-embedding-engineering/bi-encoders-vs-cross-encoders",
        slug: "03-embedding-engineering/bi-encoders-vs-cross-encoders",
        title: "Bi-Encoders vs Cross-Encoders",
        khmerTitle: "ស្ថាបត្យកម្ម Bi-Encoder ទល់នឹង Cross-Encoder",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "ពន្យល់ពី Trade-off រវាង Pre-computed Indexing និង Full Cross-Attention",
          "រចនាលំហូរ Retrieval + Reranking ពីរដំណាក់កាល",
        ],
        prerequisites: ["02-mathematics/embeddings-and-cosine-similarity"],
        keyConcepts: ["Bi-Encoder", "Cross-Encoder", "Pooling", "Two-Stage Retrieval"],
      },
      {
        id: "03-embedding-engineering/multilingual-and-khmer-embeddings",
        slug: "03-embedding-engineering/multilingual-and-khmer-embeddings",
        title: "Multilingual & Khmer Embedding Models",
        khmerTitle: "ការធ្វើ Embeddings សម្រាប់ភាសាខ្មែរ និងពហុភាសា",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "យល់ពីបញ្ហា Zero-width space និង Word Segmentation ក្នុងភាសាខ្មែរ",
          "សាកល្បង Cross-Lingual Retrieval រវាងសំណួរខ្មែរ និងឯកសារអង់គ្លេស",
        ],
        prerequisites: ["03-embedding-engineering/bi-encoders-vs-cross-encoders"],
        keyConcepts: ["BGE-M3", "Cross-Lingual Space", "Khmer Unicode", "Normalization"],
      },
      {
        id: "03-embedding-engineering/sparse-and-late-interaction-embeddings",
        slug: "03-embedding-engineering/sparse-and-late-interaction-embeddings",
        title: "Sparse (SPLADE) & Late-Interaction (ColBERT)",
        khmerTitle: "Sparse Vectors (SPLADE) និង ColBERT MaxSim",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "យល់ពី Learned Sparse Expansion ដើម្បីចាប់យកពាក្យបច្ចេកទេសជាក់លាក់",
          "ពន្យល់យន្តការ Token-Level MaxSim របស់ ColBERT",
        ],
        prerequisites: ["03-embedding-engineering/bi-encoders-vs-cross-encoders"],
        keyConcepts: ["SPLADE", "ColBERT", "MaxSim", "Multi-Vector Retrieval"],
      },
      {
        id: "03-embedding-engineering/fine-tuning-and-matryoshka-embeddings",
        slug: "03-embedding-engineering/fine-tuning-and-matryoshka-embeddings",
        title: "Fine-Tuning & Matryoshka Embeddings",
        khmerTitle: "ការ Fine-Tune Embeddings និង Matryoshka Dimensions",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "បង្កើត Hard Negatives និង Contrastive Loss (InfoNCE) សម្រាប់ Domain ជាក់លាក់",
          "កាត់បន្ថយ Dimension (e.g. 1024 → 256) ដោយប្រើ Matryoshka Embeddings",
        ],
        prerequisites: ["03-embedding-engineering/multilingual-and-khmer-embeddings"],
        keyConcepts: ["Contrastive Learning", "Hard Negatives", "MRL", "Embedding Drift"],
      },
    ],
  },
  {
    number: "04",
    folder: "04-document-engineering",
    title: "Document Engineering",
    khmerTitle: "វិស្វកម្មឯកសារ និងការរៀបចំទិន្នន័យ",
    description:
      "រៀនពីការទាញអត្ថបទពី PDF/HTML/តារាង យុទ្ធសាស្ត្រ Chunking ការបន្ថែម Metadata និង Ingestion Pipelines ដែលអាច Update ឡើងវិញដោយសុវត្ថិភាព។",
    estimatedHours: 2.5,
    objectives: [
      "បម្លែងឯកសារស្មុគស្មាញ (PDF មានតារាង, Scanned Khmer docs) ទៅជា Clean Markdown",
      "ជ្រើសរើស Chunk Size, Overlap និង Strategy សមស្របតាមប្រភេទឯកសារ",
      "រចនា Idempotent Ingestion Pipelines ជាមួយ Content Hashing",
    ],
    prerequisites: ["Module 03: Embedding Engineering"],
    lessons: [
      {
        id: "04-document-engineering/document-parsing-and-ocr",
        slug: "04-document-engineering/document-parsing-and-ocr",
        title: "PDF, Tables & Khmer OCR Parsing",
        khmerTitle: "ការ Parse PDF, តារាង និង OCR អត្ថបទខ្មែរ",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "ដោះស្រាយបញ្ហា Multi-column PDFs, Headers/Footers និង Table Serialization",
          "វាយតម្លៃគុណភាព Layout-Aware Parsers និង OCR",
        ],
        prerequisites: ["Python file I/O"],
        keyConcepts: ["Layout Parsing", "Table Markdown", "OCR Noise", "Unicode Cleanup"],
      },
      {
        id: "04-document-engineering/chunking-strategies-and-overlap",
        slug: "04-document-engineering/chunking-strategies-and-overlap",
        title: "Chunking Strategies & Context Overlap",
        khmerTitle: "យុទ្ធសាស្ត្រ Chunking និងការកំណត់ Overlap",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "ប្រៀបធៀប Fixed-Size, Recursive Character, Markdown-Header និង Semantic Chunking",
          "តុល្យភាពរវាង Retrieval Precision និង Context Completeness",
        ],
        prerequisites: ["04-document-engineering/document-parsing-and-ocr"],
        keyConcepts: ["Chunk Size", "Overlap", "Recursive Splitting", "Parent-Child Chunks"],
      },
      {
        id: "04-document-engineering/metadata-extraction-and-enrichment",
        slug: "04-document-engineering/metadata-extraction-and-enrichment",
        title: "Metadata Extraction & Contextual Enrichment",
        khmerTitle: "ការទាញ Metadata និង Contextual Retrieval",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "រចនា Metadata Schema (source, date, section, acl_roles) សម្រាប់ Filtering",
          "បន្ថែម Document Title/Summary Context ទៅលើ Chunk មុន Embed",
        ],
        prerequisites: ["04-document-engineering/chunking-strategies-and-overlap"],
        keyConcepts: ["Contextual Headers", "Metadata Schema", "Document Lineage"],
      },
      {
        id: "04-document-engineering/incremental-ingestion-pipelines",
        slug: "04-document-engineering/incremental-ingestion-pipelines",
        title: "Incremental & Idempotent Ingestion Pipelines",
        khmerTitle: "Ingestion Pipelines និងការការពារទិន្នន័យស្ទួន",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "ប្រើ Content Hash ដើម្បីរកឯកសារកែប្រែ ឬលុបចោលដោយមិន Re-embed ទាំងអស់",
          "គ្រប់គ្រង Tombstones និង Orphaned Chunks ក្នុង Vector Store",
        ],
        prerequisites: ["04-document-engineering/metadata-extraction-and-enrichment"],
        keyConcepts: ["Idempotency", "SHA-256 Hashing", "Tombstones", "Sync Pipeline"],
      },
    ],
  },
  {
    number: "05",
    folder: "05-vector-databases",
    title: "Vector Databases & Information Retrieval",
    khmerTitle: "Vector Databases និង Information Retrieval",
    description:
      "ស្វែងយល់ពីក្បួនស្វែងរក Lexical (BM25), Approximate Nearest Neighbors (HNSW/IVF), Metadata Filtering និងការជ្រើសរើស Vector Database។",
    estimatedHours: 2.5,
    objectives: [
      "យល់ពីមេកានិក BM25 និងមូលហេតុដែលវាបំពេញបន្ថែមឱ្យ Dense Search",
      "ពន្យល់របៀបដែល HNSW Graphs និង Quantization បង្កើនល្បឿនពី O(N) ទៅ O(log N)",
      "ជៀសវាងអន្ទាក់ Recall Drop ក្នុង Filtered Vector Search",
    ],
    prerequisites: ["Module 02", "Module 04"],
    lessons: [
      {
        id: "05-vector-databases/bm25-and-lexical-retrieval",
        slug: "05-vector-databases/bm25-and-lexical-retrieval",
        title: "Inverted Indexes, TF-IDF & BM25",
        khmerTitle: "Inverted Index, TF-IDF និងការស្វែងរក BM25",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "គណនាពិន្ទុ BM25 ជាមួយ Parameters k1 និង b",
          "ដឹងពេលណា Lexical Search ឈ្នះ Vector Search (IDs, Codes, Names)",
        ],
        prerequisites: ["Module 04"],
        keyConcepts: ["Inverted Index", "TF-IDF", "BM25", "Term Saturation"],
      },
      {
        id: "05-vector-databases/ann-algorithms-hnsw-ivf",
        slug: "05-vector-databases/ann-algorithms-hnsw-ivf",
        title: "ANN Algorithms: HNSW, IVF & Quantization",
        khmerTitle: "ក្បួនដោះស្រាយ ANN: HNSW, IVF និង Quantization",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "យល់ពី HNSW Parameters (M, efConstruction, efSearch) និង Memory Trade-offs",
          "ប្រៀបធៀប Scalar (SQ8) និង Product Quantization (PQ)",
        ],
        prerequisites: ["02-mathematics/similarity-metrics-and-normalization"],
        keyConcepts: ["HNSW", "IVF-Flat", "Recall vs Latency", "Product Quantization"],
      },
      {
        id: "05-vector-databases/metadata-filtering-and-hybrid-storage",
        slug: "05-vector-databases/metadata-filtering-and-hybrid-storage",
        title: "Pre-Filtering vs Post-Filtering in Vector Search",
        khmerTitle: "Pre-Filtering ទល់នឹង Post-Filtering ក្នុង Vector DB",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "វិភាគមូលហេតុដែល Post-Filtering ធ្វើឱ្យ Top-K ត្រឡប់មកទទេ",
          "ប្រើ Single-Stage Filtered HNSW Traversal ដោយសុវត្ថិភាព",
        ],
        prerequisites: ["05-vector-databases/ann-algorithms-hnsw-ivf"],
        keyConcepts: ["Pre-Filtering", "Post-Filtering", "Selectivity", "ACORN"],
      },
      {
        id: "05-vector-databases/pgvector-qdrant-and-vector-stores",
        slug: "05-vector-databases/pgvector-qdrant-and-vector-stores",
        title: "pgvector, Qdrant & Choosing a Vector Store",
        khmerTitle: "ការប្រៀបធៀប pgvector, Qdrant និង Managed Vector Stores",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "រចនា Schema ក្នុង PostgreSQL + pgvector ជាមួយ HNSW Index",
          "ជ្រើសរើស Dedicated Vector DB ទល់នឹង Relational+Vector តាមទំហំទិន្នន័យ",
        ],
        prerequisites: ["05-vector-databases/metadata-filtering-and-hybrid-storage"],
        keyConcepts: ["pgvector", "Qdrant", "DiskANN", "Operational Complexity"],
      },
    ],
  },
  {
    number: "06",
    folder: "06-basic-rag",
    title: "Build Your First RAG System",
    khmerTitle: "សាងសង់ប្រព័ន្ធ RAG ដំបូងរបស់អ្នក",
    description:
      "ផ្គុំគ្រប់ផ្នែកចូលគ្នាដើម្បីសាងសង់ End-to-End Naive RAG Pipeline ដែលមាន Grounding Prompts, Citations, Streaming និង Error Handling ត្រឹមត្រូវ។",
    estimatedHours: 2.5,
    objectives: [
      "សាងសង់ RAG Pipeline ពេញលេញដោយគ្មាន Framework Abstraction លាក់បាំង",
      "បង្កើត Prompt Packing និង Chunk Citation Tracking",
      "ដោះស្រាយករណីគ្មានព័ត៌មានក្នុងឯកសារដោយសុវត្ថិភាព",
    ],
    prerequisites: ["Module 01–05"],
    lessons: [
      {
        id: "06-basic-rag/end-to-end-rag-pipeline",
        slug: "06-basic-rag/end-to-end-rag-pipeline",
        title: "End-to-End RAG Pipeline from Scratch",
        khmerTitle: "ស្ថាបត្យកម្ម RAG ពេញលេញពីដើមដល់ចប់",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "តភ្ជាប់ Ingestion, Vector Index, Retriever និង LLM Generator ក្នុង Python",
          "ផ្ទៀងផ្ទាត់ Input/Output នៃដំណាក់កាលនីមួយៗ",
        ],
        prerequisites: ["Module 04", "Module 05"],
        keyConcepts: ["Indexing Phase", "Retrieval Phase", "Generation Phase", "Pipeline Trace"],
      },
      {
        id: "06-basic-rag/prompt-augmentation-and-citations",
        slug: "06-basic-rag/prompt-augmentation-and-citations",
        title: "Context Packing & Inline Citations",
        khmerTitle: "ការរៀបចំ Context Prompt និងការដាក់ប្រភពយោង (Citations)",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "បង្ការបញ្ហា Lost-in-the-Middle ដោយការរៀបលំដាប់ Chunks",
          "បង្ខំឱ្យ LLM ភ្ជាប់ [chunk_id] និងផ្ទៀងផ្ទាត់ Citation Validity",
        ],
        prerequisites: ["06-basic-rag/end-to-end-rag-pipeline"],
        keyConcepts: ["Lost in the Middle", "Citation Verification", "Context Window Budget"],
      },
      {
        id: "06-basic-rag/streaming-and-error-handling",
        slug: "06-basic-rag/streaming-and-error-handling",
        title: "Streaming, Thresholds & Safe Abstention",
        khmerTitle: "Streaming ចម្លើយ និងការបដិសេធដោយសុវត្ថិភាព",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "កំណត់ Similarity Thresholds និង Fallback Messages នៅពេល Retrieval ខ្សោយ",
          "បញ្ជូន Citations មុន ឬជាមួយ Streaming Tokens",
        ],
        prerequisites: ["06-basic-rag/prompt-augmentation-and-citations"],
        keyConcepts: ["SSE Streaming", "Score Threshold", "Graceful Degradation"],
      },
      {
        id: "06-basic-rag/naive-rag-failure-modes",
        slug: "06-basic-rag/naive-rag-failure-modes",
        title: "Diagnosing Naive RAG Failure Modes",
        khmerTitle: "ការវិភាគចំណុចខ្សោយនៃ Naive RAG",
        status: "Implemented",
        estimatedMinutes: 30,
        objectives: [
          "កំណត់អត្តសញ្ញាណ ៧ ចំណុចបរាជ័យធម្មតារបស់ Naive RAG (Barnett et al.)",
          "បំបែកបញ្ហា Retrieval Failure ពី Generation Failure",
        ],
        prerequisites: ["06-basic-rag/streaming-and-error-handling"],
        keyConcepts: ["Missing Top-K", "Wrong Granularity", "Multi-Hop Gap", "Root Cause Analysis"],
      },
    ],
  },
  {
    number: "07",
    folder: "07-advanced-rag",
    title: "Advanced RAG Techniques",
    khmerTitle: "បច្ចេកទេស Advanced RAG",
    description:
      "ដោះស្រាយដែនកំណត់នៃ Naive RAG តាមរយៈ Query Transformation (HyDE), Hybrid Search (RRF), Cross-Encoder Reranking និង GraphRAG។",
    estimatedHours: 3,
    objectives: [
      "បង្កើន Recall ដោយ Query Rewriting, Decomposition និង HyDE",
      "បញ្ចូល BM25 + Dense Retrieval ដោយប្រើ Reciprocal Rank Fusion (RRF)",
      "ប្រើ Reranking និង Graph Retrieval សម្រាប់សំណួរស្មុគស្មាញ",
    ],
    prerequisites: ["Module 06: Build Your First RAG System"],
    lessons: [
      {
        id: "07-advanced-rag/query-rewriting-and-hyde",
        slug: "07-advanced-rag/query-rewriting-and-hyde",
        title: "Query Rewriting, Multi-Query & HyDE",
        khmerTitle: "ការសរសេរសំណួរឡើងវិញ និង HyDE",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "ដោះស្រាយសំណួរអំពីការសន្ទនាច្រើនវេន (Coreference Resolution)",
          "ប្រើ Hypothetical Document Embeddings (HyDE) និងដឹងពីហានិភ័យ Hallucination របស់វា",
        ],
        prerequisites: ["Module 06"],
        keyConcepts: ["Query Rewrite", "Sub-query Decomposition", "HyDE", "Multi-Query"],
      },
      {
        id: "07-advanced-rag/hybrid-search-and-rrf",
        slug: "07-advanced-rag/hybrid-search-and-rrf",
        title: "Hybrid Search & Reciprocal Rank Fusion",
        khmerTitle: "Hybrid Search និងរូបមន្ត RRF",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "គណនា RRF Score ដោយមិនចាំបាច់ Normalize ពិន្ទុដើមរវាង BM25 និង Cosine",
          "លៃតម្រូវទម្ងន់ Dense vs Lexical តាមប្រភេទសំណួរ",
        ],
        prerequisites: ["05-vector-databases/bm25-and-lexical-retrieval"],
        keyConcepts: ["Hybrid Retrieval", "RRF Formula", "Score Calibration"],
      },
      {
        id: "07-advanced-rag/reranking-and-context-compression",
        slug: "07-advanced-rag/reranking-and-context-compression",
        title: "Cross-Encoder Reranking & Compression",
        khmerTitle: "Reranking និងការបង្រួមបរិបទ",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "ទាញ Top-50 ចម្រោះមក Top-5 ដោយ Cross-Encoder Reranker",
          "កាត់បន្ថយ Noise Tokens មុនបញ្ជូនឱ្យ Generator",
        ],
        prerequisites: ["07-advanced-rag/hybrid-search-and-rrf"],
        keyConcepts: ["Cross-Encoder Reranker", "Precision@5", "Context Compression"],
      },
      {
        id: "07-advanced-rag/graph-rag-and-structured-retrieval",
        slug: "07-advanced-rag/graph-rag-and-structured-retrieval",
        title: "GraphRAG & Structured Text-to-SQL Routing",
        khmerTitle: "GraphRAG និងការស្វែងរកលើទិន្នន័យរចនាសម្ព័ន្ធ",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "សម្គាល់សំណួរ Global Summarization vs Local Entity Hop",
          "ដឹងពេលណាត្រូវបញ្ជូនសំណួរទៅ SQL/API ជំនួស Vector Search",
        ],
        prerequisites: ["07-advanced-rag/reranking-and-context-compression"],
        keyConcepts: ["Entity Graph", "Community Summaries", "Text-to-SQL", "Hybrid Architecture"],
      },
    ],
  },
  {
    number: "08",
    folder: "08-agentic-rag",
    title: "Agentic RAG",
    khmerTitle: "ប្រព័ន្ធ Agentic RAG",
    description:
      "បង្កើតប្រព័ន្ធស្វែងរកឆ្លាតវៃដែលចេះ Route សំណួរ វាយតម្លៃគុណភាពឯកសារដោយខ្លួនឯង (CRAG/Self-RAG) និងស្វែងរកច្រើនដំណាក់កាល។",
    estimatedHours: 3,
    objectives: [
      "រចនា Query Router ឆ្លងកាត់ Vector Store, Web Search និង SQL Tools",
      "អនុវត្ត Self-Correction Loop នៅពេល Retrieval ដំបូងមិនគ្រប់គ្រាន់",
      "គ្រប់គ្រង Max Iterations, Latency Budgets និង Loop Termination",
    ],
    prerequisites: ["Module 07: Advanced RAG Techniques"],
    lessons: [
      {
        id: "08-agentic-rag/query-routing-and-intent-classification",
        slug: "08-agentic-rag/query-routing-and-intent-classification",
        title: "Semantic Routing & Tool Selection",
        khmerTitle: "Query Routing និងការជ្រើសរើសឧបករណ៍ស្វែងរក",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "បង្កើត Semantic + LLM Router ដែលលឿន និងមាន Fallback ត្រឹមត្រូវ",
          "ជៀសវាងការហៅ Retrieval លើសំណួរមិនចាំបាច់",
        ],
        prerequisites: ["Module 07"],
        keyConcepts: ["Semantic Router", "Tool Calling", "Intent Classification"],
      },
      {
        id: "08-agentic-rag/self-rag-and-crag",
        slug: "08-agentic-rag/self-rag-and-crag",
        title: "Corrective RAG (CRAG) & Self-RAG",
        khmerTitle: "Corrective RAG និងការវាយតម្លៃខ្លួនឯង",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "វាយតម្លៃ Context Relevance មុនបង្កើតចម្លើយ (Correct / Ambiguous / Incorrect)",
          "ធ្វើ Query Rewrite ឬ Fallback ទៅប្រភពបន្ថែមដោយស្វ័យប្រវត្តិ",
        ],
        prerequisites: ["08-agentic-rag/query-routing-and-intent-classification"],
        keyConcepts: ["CRAG", "Self-RAG", "Relevance Grader", "Hallucination Check"],
      },
      {
        id: "08-agentic-rag/multi-step-iterative-retrieval",
        slug: "08-agentic-rag/multi-step-iterative-retrieval",
        title: "Multi-Hop Reasoning & Iterative Retrieval",
        khmerTitle: "ការស្វែងរកច្រើនជំហានសម្រាប់សំណួរ Multi-Hop",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "បំបែកសំណួរដែលត្រូវការការតភ្ជាប់ព័ត៌មានពីឯកសារច្រើន",
          "កំណត់ Stop Conditions និង Budget Caps ដើម្បីកុំឱ្យ Agent រត់មិនឈប់",
        ],
        prerequisites: ["08-agentic-rag/self-rag-and-crag"],
        keyConcepts: ["Multi-Hop QA", "IRCoT", "Loop Guardrails", "State Machine"],
      },
      {
        id: "08-agentic-rag/memory-and-multi-agent-rag",
        slug: "08-agentic-rag/memory-and-multi-agent-rag",
        title: "Conversational Memory & Multi-Agent Retrieval",
        khmerTitle: "Memory និងការសហការគ្នារវាង Retrieval Agents",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "បែងចែក Working Context, Episodic Memory និង Shared Knowledge Base",
          "ដឹងពេលណា Single-Agent Workflow ប្រសើរជាង Multi-Agent",
        ],
        prerequisites: ["08-agentic-rag/multi-step-iterative-retrieval"],
        keyConcepts: ["Episodic Memory", "Planner-Retriever", "Cost vs Accuracy"],
      },
    ],
  },
  {
    number: "09",
    folder: "09-rag-evaluation",
    title: "RAG Evaluation & Testing",
    khmerTitle: "ការវាយតម្លៃ និងការធ្វើតេស្តប្រព័ន្ធ RAG",
    description:
      "វាស់វែងគុណភាព Retrieval (Recall@K, MRR, NDCG) និង Generation (Faithfulness, Answer Relevance) ដើម្បីកែលម្អប្រព័ន្ធផ្អែកលើទិន្នន័យពិត។",
    estimatedHours: 2.5,
    objectives: [
      "គណនា Recall@K, Precision@K, MRR និង NDCG@K លើ Golden Dataset",
      "វាយតម្លៃ RAG Triad ដោយ LLM-as-a-Judge មាន Calibration ត្រឹមត្រូវ",
      "ដាក់បញ្ចូល Automated Evaluation Gates ទៅក្នុង CI/CD",
    ],
    prerequisites: ["Module 06", "Module 07"],
    lessons: [
      {
        id: "09-rag-evaluation/retrieval-metrics-recall-mrr-ndcg",
        slug: "09-rag-evaluation/retrieval-metrics-recall-mrr-ndcg",
        title: "Retrieval Metrics: Recall@K, MRR & NDCG",
        khmerTitle: "រង្វាស់ Retrieval: Recall@K, MRR និង NDCG",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "គណនា Recall@K និង Mean Reciprocal Rank ដោយ Python",
          "ប្រើ NDCG នៅពេលឯកសារមានកម្រិតពាក់ព័ន្ធខុសគ្នា (Graded Relevance)",
        ],
        prerequisites: ["Module 06"],
        keyConcepts: ["Recall@K", "MRR", "NDCG", "Hit Rate"],
      },
      {
        id: "09-rag-evaluation/generation-faithfulness-and-relevance",
        slug: "09-rag-evaluation/generation-faithfulness-and-relevance",
        title: "The RAG Triad: Faithfulness & Relevance",
        khmerTitle: "RAG Triad: Faithfulness, Context & Answer Relevance",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "វាស់ Faithfulness ដោយបំបែកចម្លើយជា Atomic Claims ផ្ទៀងផ្ទាត់នឹង Context",
          "សម្គាល់ចម្លើយត្រឹមត្រូវ ប៉ុន្តែមិនផ្អែកលើ Context",
        ],
        prerequisites: ["09-rag-evaluation/retrieval-metrics-recall-mrr-ndcg"],
        keyConcepts: ["Faithfulness", "Context Precision", "Atomic Claims", "RAGAS"],
      },
      {
        id: "09-rag-evaluation/golden-datasets-and-synthetic-eval",
        slug: "09-rag-evaluation/golden-datasets-and-synthetic-eval",
        title: "Golden Datasets & LLM-as-a-Judge",
        khmerTitle: "ការបង្កើត Golden Dataset និង LLM-as-a-Judge",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "រចនាសំណួរតេស្តពិតប្រាកដ (Negative/Unanswerable cases, Adversarial queries)",
          "ការពារ Position Bias និង Verbosity Bias ក្នុង LLM Judge",
        ],
        prerequisites: ["09-rag-evaluation/generation-faithfulness-and-relevance"],
        keyConcepts: ["Golden Set", "Synthetic QA", "Judge Calibration", "Inter-Annotator Agreement"],
      },
      {
        id: "09-rag-evaluation/ci-regression-testing-for-rag",
        slug: "09-rag-evaluation/ci-regression-testing-for-rag",
        title: "CI Regression Testing for RAG",
        khmerTitle: "Regression Testing ស្វ័យប្រវត្តិក្នុង CI/CD",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "សរសេរ Unit Tests សម្រាប់ Chunking/Filtering និង Integration Eval Suites",
          "ទប់ស្កាត់ការផ្លាស់ប្តូរ Prompt ឬ Chunk Size ដែលធ្វើឱ្យ Recall ធ្លាក់ចុះ",
        ],
        prerequisites: ["09-rag-evaluation/golden-datasets-and-synthetic-eval"],
        keyConcepts: ["Regression Gate", "Deterministic Tests", "Eval Harness"],
      },
    ],
  },
  {
    number: "10",
    folder: "10-production-rag",
    title: "Production RAG Engineering",
    khmerTitle: "វិស្វកម្ម RAG កម្រិតផលិតកម្ម (Production)",
    description:
      "រៀនពីសុវត្ថិភាព (Document ACLs, Prompt Injection Defense), Semantic Caching, Latency Optimization, Observability និង Zero-Downtime Re-Indexing។",
    estimatedHours: 3,
    objectives: [
      "ការពារការលេចធ្លាយទិន្នន័យឆ្លងសិទ្ធិអ្នកប្រើប្រាស់ (IDOR / Document ACL Enforcement)",
      "កាត់បន្ថយ P95 Latency និង API Cost ដោយ Caching និង Batching",
      "ដាក់ប្រព័ន្ធ Tracing ពី Query រហូតដល់ Retrieved Chunks និង Token Usage",
    ],
    prerequisites: ["Module 06–09"],
    lessons: [
      {
        id: "10-production-rag/latency-caching-and-cost-optimization",
        slug: "10-production-rag/latency-caching-and-cost-optimization",
        title: "Latency Budgets, Semantic Caching & Cost",
        khmerTitle: "ការបង្កើនល្បឿន, Semantic Caching និងការគ្រប់គ្រងថ្លៃដើម",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "បំបែក Latency Budget (Embedding + Vector DB + Rerank + TTFT)",
          "ប្រើ Semantic Cache ដោយប្រយ័ត្នប្រយែងចំពោះ Permission Boundaries",
        ],
        prerequisites: ["Module 09"],
        keyConcepts: ["TTFT", "Semantic Cache", "Embedding Batching", "P95 Latency"],
      },
      {
        id: "10-production-rag/security-pii-and-acl-filtering",
        slug: "10-production-rag/security-pii-and-acl-filtering",
        title: "Document ACLs, PII & Prompt Injection Defense",
        khmerTitle: "សុវត្ថិភាព: Document ACLs, PII និង Prompt Injection",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "អនុវត្ត Tenant និង Role Filtering នៅកម្រិត Vector Query ជានិច្ច",
          "ការពារ Indirect Prompt Injection ដែលលាក់ក្នុងឯកសារ Indexed",
        ],
        prerequisites: ["05-vector-databases/metadata-filtering-and-hybrid-storage"],
        keyConcepts: ["ACL Enforcement", "Indirect Injection", "PII Redaction", "Multi-Tenancy"],
      },
      {
        id: "10-production-rag/observability-tracing-and-feedback",
        slug: "10-production-rag/observability-tracing-and-feedback",
        title: "Observability, Tracing & Feedback Loops",
        khmerTitle: "Observability, Distributed Tracing និង Feedback Loops",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "កត់ត្រា Trace ID, Retrieved Chunk IDs, Scores និង Token Latency ដោយមិន Log PII",
          "បម្លែង User Thumbs-Down ទៅជា Test Cases ថ្មីក្នុង Golden Dataset",
        ],
        prerequisites: ["10-production-rag/latency-caching-and-cost-optimization"],
        keyConcepts: ["OpenTelemetry", "Retrieval Telemetry", "Data Flywheel"],
      },
      {
        id: "10-production-rag/scaling-index-updates-and-slas",
        slug: "10-production-rag/scaling-index-updates-and-slas",
        title: "Zero-Downtime Re-Indexing & SLAs",
        khmerTitle: "Zero-Downtime Re-Indexing និងការគ្រប់គ្រង Scale",
        status: "Implemented",
        estimatedMinutes: 40,
        objectives: [
          "អនុវត្ត Blue-Green Index Aliasing នៅពេលផ្លាស់ប្តូរ Embedding Model",
          "រចនា Rate Limiting, Circuit Breakers និង Model Failover",
        ],
        prerequisites: ["10-production-rag/observability-tracing-and-feedback"],
        keyConcepts: ["Blue-Green Indexing", "Alias Swap", "Circuit Breaker", "SLA"],
      },
      {
        id: "10-production-rag/end-to-end-rag-system-architecture",
        slug: "10-production-rag/end-to-end-rag-system-architecture",
        title: "End-to-End RAG System Architecture",
        khmerTitle: "ស្ថាបត្យកម្មពេញលេញនៃ Enterprise FAQ RAG System",
        status: "Implemented",
        estimatedMinutes: 60,
        objectives: [
          "រចនា Modular Monolith + Celery/Redis Async Ingestion និង Sync Retrieval",
          "សាងសង់ PostgreSQL + pgvector 12-table schema ជាមួយ HNSW, FTS និង versioning",
          "ជ្រើសរើស Deterministic FAQ RAG Pipeline ធៀបនឹង Agentic RAG (create_agent)",
        ],
        prerequisites: ["10-production-rag/scaling-index-updates-and-slas"],
        keyConcepts: ["Modular Monolith", "Docling", "pgvector", "Celery + Redis", "Deterministic RAG"],
      },
    ],
  },
  {
    number: "11",
    folder: "11-enterprise-capstone",
    title: "Enterprise RAG Capstone",
    khmerTitle: "គម្រោងបញ្ចប់កម្រិតសហគ្រាស (Enterprise Capstone)",
    description:
      "អនុវត្តចំណេះដឹងទាំងអស់ដើម្បីស្ថាបនាប្រព័ន្ធ Bilingual Enterprise Knowledge Assistant ដែលមាន ACLs, Hybrid Reranking, Evaluation និង Architecture Review។",
    estimatedHours: 3.5,
    objectives: [
      "សរសេរ Architecture Specification និង Threat Model សម្រាប់ប្រព័ន្ធ RAG សហគ្រាស",
      "សាងសង់ Ingestion + Permissioned Hybrid Retrieval + Reranking Pipeline",
      "បង្ហាញលទ្ធផល Evaluation Report ជាមួយ Recall, Faithfulness និង P95 Latency",
    ],
    prerequisites: ["Module 01–10"],
    lessons: [
      {
        id: "11-enterprise-capstone/capstone-architecture-and-spec",
        slug: "11-enterprise-capstone/capstone-architecture-and-spec",
        title: "Capstone Spec: Enterprise Knowledge Assistant",
        khmerTitle: "លក្ខណៈបច្ចេកទេស និងស្ថាបត្យកម្មគម្រោងបញ្ចប់",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "កំណត់ Non-Functional Requirements (SLA, Security, Bilingual Khmer-English)",
          "គូស Data Flow និង Trust Boundaries ពេញលេញ",
        ],
        prerequisites: ["Module 10"],
        keyConcepts: ["ADR", "Threat Model", "Acceptance Criteria"],
      },
      {
        id: "11-enterprise-capstone/capstone-ingestion-and-acl-index",
        slug: "11-enterprise-capstone/capstone-ingestion-and-acl-index",
        title: "Capstone Part 2: Ingestion & ACL Vector Index",
        khmerTitle: "ការសាងសង់ Ingestion Pipeline និង Permissioned Index",
        status: "Implemented",
        estimatedMinutes: 60,
        objectives: [
          "អនុវត្ត Incremental Parsing, Chunking និង Role-Based Metadata Tagging",
          "ផ្ទៀងផ្ទាត់ថា Unauthorized Users មិនអាចទាញឯកសារសម្ងាត់បាន",
        ],
        prerequisites: ["11-enterprise-capstone/capstone-architecture-and-spec"],
        keyConcepts: ["Idempotent Sync", "ACL Verification", "Hybrid Index"],
      },
      {
        id: "11-enterprise-capstone/capstone-hybrid-rerank-and-eval",
        slug: "11-enterprise-capstone/capstone-hybrid-rerank-and-eval",
        title: "Capstone Part 3: Hybrid Reranking & Eval Suite",
        khmerTitle: "ការបញ្ចូល Hybrid + Reranking និង Evaluation Benchmark",
        status: "Implemented",
        estimatedMinutes: 60,
        objectives: [
          "ប្រៀបធៀប Baseline Naive RAG ទល់នឹង Hybrid + Reranked RAG លើ Golden Set",
          "សម្រេច Target Recall@5 និង Faithfulness Gate",
        ],
        prerequisites: ["11-enterprise-capstone/capstone-ingestion-and-acl-index"],
        keyConcepts: ["A/B Benchmark", "RRF + Rerank", "Faithfulness Gate"],
      },
      {
        id: "11-enterprise-capstone/capstone-deployment-and-review",
        slug: "11-enterprise-capstone/capstone-deployment-and-review",
        title: "Capstone Part 4: Production Hardening & Review",
        khmerTitle: "ការត្រួតពិនិត្យ Production Readiness និងការការពារគម្រោង",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "រៀបចំ Observability Dashboard, Runbooks និង Incident Playbook",
          "ឆ្លងកាត់ Production Readiness Checklist",
        ],
        prerequisites: ["11-enterprise-capstone/capstone-hybrid-rerank-and-eval"],
        keyConcepts: ["Runbook", "Load Testing", "Post-Launch Review"],
      },
      {
        id: "11-enterprise-capstone/enterprise-rag-project-structure",
        slug: "11-enterprise-capstone/enterprise-rag-project-structure",
        title: "Enterprise RAG Project Structure & Implementation Blueprint",
        khmerTitle: "រចនាសម្ព័ន្ធ Monorepo, FastAPI Layers, API Design និង Docker Stack",
        status: "Implemented",
        estimatedMinutes: 60,
        objectives: [
          "រៀបចំ Monorepo (apps/web, apps/api, infrastructure/) ជាមួយ Dependency Direction ច្បាស់",
          "អនុវត្ត FastAPI Router -> Service -> Repository -> Database + Alembic + Celery",
          "រចនា REST API Contracts, Next.js Chat/Admin/Widget និង Docker Compose",
        ],
        prerequisites: ["10-production-rag/end-to-end-rag-system-architecture", "11-enterprise-capstone/capstone-architecture-and-spec"],
        keyConcepts: ["Monorepo", "FastAPI Layers", "SQLAlchemy + pgvector", "Docker Compose", "Embeddable Widget"],
      },
    ],
  },
  {
    number: "12",
    folder: "12-advanced-ai-specialization",
    title: "Advanced AI Specialization",
    khmerTitle: "ឯកទេស AI កម្រិតខ្ពស់",
    description:
      "ស្វែងយល់ពី Multimodal RAG (រូបភាព/គំនូសតាង PDF), ការ Fine-Tune Generator សម្រាប់ RAG (RAFT), Long-Context Frontiers និងទិសដៅស្រាវជ្រាវថ្មីៗ។",
    estimatedHours: 2.5,
    objectives: [
      "រចនា Multimodal Retrieval សម្រាប់ស្លាយ រូបភាព និងដ្យាក្រាមបច្ចេកទេស",
      "យល់ពី RAFT (Retrieval Aware Fine-Tuning) ដើម្បីបង្រៀន LLM ឱ្យមិនអើពើ Distractor Chunks",
      "តាមដានការស្រាវជ្រាវថ្មីៗក្នុង Information Retrieval និង Context Engineering",
    ],
    prerequisites: ["Module 11: Enterprise RAG Capstone"],
    lessons: [
      {
        id: "12-advanced-ai-specialization/multimodal-rag-images-and-tables",
        slug: "12-advanced-ai-specialization/multimodal-rag-images-and-tables",
        title: "Multimodal RAG: Vision Encoders & ColPali",
        khmerTitle: "Multimodal RAG: ការស្វែងរកលើរូបភាព តារាង និង PDF Pages",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "ប្រៀបធៀប Image-Captioning Pipeline ទល់នឹង Late-Interaction Visual Retrieval (ColPali)",
          "រចនា Prompt បញ្ជូនទំព័រ PDF ជា Image ទៅកាន់ Vision-Language Model",
        ],
        prerequisites: ["Module 11"],
        keyConcepts: ["Vision Encoders", "ColPali", "Multimodal Grounding"],
      },
      {
        id: "12-advanced-ai-specialization/fine-tuning-generators-for-rag",
        slug: "12-advanced-ai-specialization/fine-tuning-generators-for-rag",
        title: "RAFT: Retrieval-Aware Fine-Tuning",
        khmerTitle: "RAFT និងការ Fine-Tune Generator សម្រាប់ RAG",
        status: "Implemented",
        estimatedMinutes: 45,
        objectives: [
          "បង្កើត Training Data ដែលមានទាំង Oracle Documents និង Distractor Documents",
          "បង្កើនភាពធន់របស់ Open-Weights LLMs លើ Context ដែលមាន Noise",
        ],
        prerequisites: ["09-rag-evaluation/generation-faithfulness-and-relevance"],
        keyConcepts: ["RAFT", "Distractor Robustness", "Chain-of-Thought Grounding"],
      },
      {
        id: "12-advanced-ai-specialization/long-context-models-vs-rag-frontiers",
        slug: "12-advanced-ai-specialization/long-context-models-vs-rag-frontiers",
        title: "Long-Context Caching & Context Engineering",
        khmerTitle: "អនាគតនៃ Long Context, Prompt Caching និង RAG",
        status: "Implemented",
        estimatedMinutes: 35,
        objectives: [
          "វិភាគ Hybrid Long-Context + Retrieval (CAG/RAG Convergence)",
          "វាយតម្លៃ Context Rot និងសេដ្ឋកិច្ចនៃ Prefix Caching",
        ],
        prerequisites: ["12-advanced-ai-specialization/multimodal-rag-images-and-tables"],
        keyConcepts: ["Context Caching", "Context Rot", "Hybrid Memory"],
      },
      {
        id: "12-advanced-ai-specialization/research-frontiers-and-reading-list",
        slug: "12-advanced-ai-specialization/research-frontiers-and-reading-list",
        title: "Research Frontiers & Engineering Reading List",
        khmerTitle: "ទិសដៅស្រាវជ្រាវ និងឯកសារយោងសំខាន់ៗ",
        status: "Implemented",
        estimatedMinutes: 30,
        objectives: [
          "សង្ខេប Paper ស្នូលៗពី Lewis et al. (2020) ដល់ Active Retrieval ទំនើប",
          "រៀបចំផែនការសិក្សាបន្ត និងការចូលរួម Open Source",
        ],
        prerequisites: ["Module 12"],
        keyConcepts: ["Primary Literature", "Benchmarks (BEIR/MTEB)", "Continuous Learning"],
      },
    ],
  },
];

export interface CourseProgressSummary {
  totalModules: number;
  totalLessons: number;
  implementedLessons: number;
  inProgressLessons: number;
  plannedLessons: number;
  userCompletedLessons: number;
  totalEstimatedHours: number;
}

export function getAllLessons(): CurriculumLesson[] {
  return CURRICULUM_MODULES.flatMap((mod) => mod.lessons);
}

export function findLessonByUrl(url: string): CurriculumLesson | undefined {
  const normalized = url.replace(/^\/docs\/?/, "").replace(/\/$/, "");
  return getAllLessons().find((lesson) => lesson.slug === normalized);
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
  const lessons = getAllLessons();
  let implementedLessons = 0;
  let inProgressLessons = 0;
  let plannedLessons = 0;
  let userCompletedLessons = 0;

  for (const lesson of lessons) {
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

  const totalMinutes = lessons.reduce((sum, l) => sum + l.estimatedMinutes, 0);

  return {
    totalModules: CURRICULUM_MODULES.length,
    totalLessons: lessons.length,
    implementedLessons,
    inProgressLessons,
    plannedLessons,
    userCompletedLessons,
    totalEstimatedHours: Math.round((totalMinutes / 60) * 10) / 10,
  };
}
