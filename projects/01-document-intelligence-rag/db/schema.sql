CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS documents (
    id TEXT PRIMARY KEY,
    tenant_id TEXT NOT NULL,
    title TEXT NOT NULL,
    content_sha256 TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS document_chunks (
    id TEXT PRIMARY KEY,
    doc_id TEXT NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
    tenant_id TEXT NOT NULL,
    heading_path TEXT NOT NULL,
    page_no INT NOT NULL DEFAULT 1,
    content TEXT NOT NULL,
    embedding halfvec(1024) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_doc_chunks_tenant ON document_chunks (tenant_id, doc_id);
CREATE INDEX IF NOT EXISTS idx_doc_chunks_hnsw ON document_chunks USING hnsw (embedding halfvec_cosine_ops) WITH (m = 16, ef_construction = 128);
