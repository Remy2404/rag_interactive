"use client";

import { ChevronDown, ChevronRight, FileCode2, Folder, FolderOpen } from "lucide-react";
import { useState } from "react";
import { SimulationBadge } from "./SimulationBadge";

export interface TreeEntry {
  id: string;
  name: string;
  kind: "dir" | "file";
  layer: string;
  summary: string;
  children?: readonly TreeEntry[];
}

const ENTERPRISE_TREE: readonly TreeEntry[] = [
  {
    id: "root",
    name: "enterprise-faq-rag/",
    kind: "dir",
    layer: "Monorepo Root",
    summary: "រក្សា frontend, backend, infrastructure និង docs ក្នុង repository តែមួយដើម្បី sync API contracts និង Docker setup។",
    children: [
      {
        id: "apps",
        name: "apps/",
        kind: "dir",
        layer: "Applications",
        summary: "បំបែក Deployable Applications ជា web (Next.js) និង api (FastAPI + Celery workers)។",
        children: [
          {
            id: "web",
            name: "web/src/",
            kind: "dir",
            layer: "Frontend (Next.js + TS)",
            summary: "Public FAQ Chat, Embeddable Widget, Admin Knowledge Management និង Analytics UI។",
            children: [
              { id: "web-app", name: "app/", kind: "dir", layer: "App Router", summary: "Routes: /, /chat, /admin/knowledge, /admin/gaps, and /widget." },
              { id: "web-components", name: "components/", kind: "dir", layer: "UI Layer", summary: "ChatBox, CitationDrawer, DocumentUploadModal, VersionDiffViewer." },
              { id: "web-hooks", name: "hooks/", kind: "dir", layer: "Client State", summary: "useChatStream, useIngestionPoll, useAuthSession." },
              { id: "web-lib", name: "lib/", kind: "dir", layer: "API Client", summary: "Typed fetch wrapper to FastAPI /api/v1/* (no DB or LLM keys on client)." },
              { id: "web-types", name: "types/", kind: "dir", layer: "Contracts", summary: "Shared TypeScript interfaces matching Pydantic response schemas." },
            ],
          },
          {
            id: "api",
            name: "api/",
            kind: "dir",
            layer: "Backend (FastAPI Modular Monolith)",
            summary: "អនុវត្ត Router → Service → Repository → Database និង Background Workers។",
            children: [
              { id: "api-main", name: "app/main.py", kind: "file", layer: "Entrypoint", summary: "បង្កើត FastAPI app, CORS, lifespan pools, exception handlers និង router mounts។" },
              { id: "api-routers", name: "app/api/", kind: "dir", layer: "Controller Layer", summary: "HTTP validation (Pydantic), Auth/RBAC dependencies និង response serialization។" },
              { id: "api-core", name: "app/core/", kind: "dir", layer: "Config & Security", summary: "Settings (env vars), logging, rate limiting, domain exceptions។" },
              { id: "api-db", name: "app/db/", kind: "dir", layer: "Database Session", summary: "Async SQLAlchemy engine, session factory, pgvector extension setup។" },
              { id: "api-models", name: "app/models/", kind: "dir", layer: "ORM Models", summary: "SQLAlchemy tables (users, knowledge_items, knowledge_versions, chunks, ... )។" },
              { id: "api-schemas", name: "app/schemas/", kind: "dir", layer: "DTO Contracts", summary: "Pydantic v2 request/response models ដាច់ដោយឡែកពី DB ORM models។" },
              { id: "api-repos", name: "app/repositories/", kind: "dir", layer: "Repository Layer", summary: "SQL/pgvector queries តែប៉ុណ្ណោះ (គ្មាន business rules ឬ LLM calls)។" },
              {
                id: "api-services",
                name: "app/services/",
                kind: "dir",
                layer: "Service Layer (Business Logic)",
                summary: "Domain modules ក្នុង Modular Monolith — ហៅ repositories & integrations តាម interfaces។",
                children: [
                  { id: "svc-ing", name: "ingestion/", kind: "dir", layer: "Ingestion Service", summary: "Docling parse, OCR, HybridChunker, SHA-256 idempotency, draft creation។" },
                  { id: "svc-ret", name: "retrieval/", kind: "dir", layer: "Retrieval Service", summary: "Query embed, published-only filter, pgvector + FTS hybrid & optional rerank។" },
                  { id: "svc-gen", name: "generation/", kind: "dir", layer: "Generation Service", summary: "Deterministic LangChain + OpenRouter invocation, citation verification & fallback។" },
                  { id: "svc-pub", name: "publishing/", kind: "dir", layer: "Publishing Service", summary: "Review workflow, atomic published_version_id swap & emergency unpublish." },
                  { id: "svc-eval", name: "evaluation/", kind: "dir", layer: "Evaluation Service", summary: "Ragas faithfulness, context recall & automated regression checks។" },
                  { id: "svc-ana", name: "analytics/", kind: "dir", layer: "Analytics Service", summary: "Feedback aggregation, knowledge_gaps clustering & dashboard KPIs។" },
                ],
              },
              { id: "api-int", name: "app/integrations/", kind: "dir", layer: "External Adapters", summary: "OpenRouter, SentenceTransformers, Docling, S3 client, Langfuse wrappers។" },
              { id: "api-workers", name: "app/workers/", kind: "dir", layer: "Celery Tasks", summary: "Celery app config & async document ingestion task retries/dead-letter handling។" },
              { id: "api-prompts", name: "app/prompts/", kind: "dir", layer: "Prompt Templates", summary: "Versioned system prompts with strict citation & injection guardrails។" },
              { id: "api-mig", name: "migrations/", kind: "dir", layer: "Alembic", summary: "Versioned schema migrations including CREATE EXTENSION vector and HNSW indexes." },
              { id: "api-tests", name: "tests/", kind: "dir", layer: "Test Suite", summary: "Unit tests (services), repository DB tests, API contract & Ragas regression tests។" },
              { id: "api-pyproj", name: "pyproject.toml", kind: "file", layer: "Dependencies", summary: "FastAPI, SQLAlchemy, pgvector, Docling, Celery, LangChain, Ragas, Langfuse។" },
            ],
          },
        ],
      },
      {
        id: "infra",
        name: "infrastructure/",
        kind: "dir",
        layer: "Deployment & Ops",
        summary: "Dockerfiles, Docker Compose stack និង database initialization scripts។",
        children: [
          { id: "inf-docker", name: "docker/", kind: "dir", layer: "Container Builds", summary: "Multi-stage Dockerfiles for web, api, and worker containers." },
          { id: "inf-compose", name: "docker-compose.yml", kind: "file", layer: "Local & Prod Orchestration", summary: "Runs web, api, celery-worker, postgres(pgvector), redis, and minio(S3)." },
          { id: "inf-db", name: "database/", kind: "dir", layer: "DB Init", summary: "Postgres init-pgvector.sql enabling vector and pg_trgm extensions." },
        ],
      },
      { id: "docs", name: "docs/", kind: "dir", layer: "Documentation", summary: "ADRs, runbooks, API specs, and onboarding guides។" },
      { id: "scripts", name: "scripts/", kind: "dir", layer: "CLI Utilities", summary: "Seed admin user, bulk FAQ import, and Ragas CI evaluation runner។" },
      { id: "env", name: ".env.example", kind: "file", layer: "Config Template", summary: "Non-secret template documenting DB URL, Redis, S3, OpenRouter & Langfuse keys។" },
      { id: "readme", name: "README.md", kind: "file", layer: "Entry Docs", summary: "Quickstart commands for Docker Compose, migrations, tests, and local dev។" },
    ],
  },
];

function collectAllIds(entries: readonly TreeEntry[]): string[] {
  const out: string[] = [];
  for (const e of entries) {
    if (e.kind === "dir") out.push(e.id);
    if (e.children) out.push(...collectAllIds(e.children));
  }
  return out;
}

export function ProjectTreeExplorer() {
  const [expanded, setExpanded] = useState<Set<string>>(
    () => new Set(["root", "apps", "web", "api", "api-services", "infra"])
  );
  const [selected, setSelected] = useState<TreeEntry>(ENTERPRISE_TREE[0]);

  const toggleDir = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => setExpanded(new Set(collectAllIds(ENTERPRISE_TREE)));
  const collapseAll = () => setExpanded(new Set(["root"]));

  const renderNodes = (nodes: readonly TreeEntry[], depth = 0) =>
    nodes.map((node) => {
      const isDir = node.kind === "dir";
      const isOpen = expanded.has(node.id);
      const isSelected = selected.id === node.id;

      return (
        <div key={node.id}>
          <button
            type="button"
            onClick={() => {
              setSelected(node);
              if (isDir) toggleDir(node.id);
            }}
            style={{ paddingLeft: `${8 + depth * 14}px` }}
            className={`flex w-full items-center gap-1.5 rounded px-2 py-1 text-left font-mono text-xs transition-colors ${
              isSelected
                ? "bg-[var(--rag-accent-soft)] font-semibold text-fd-foreground"
                : "text-fd-foreground/85 hover:bg-fd-muted/60"
            }`}
          >
            {isDir ? (
              isOpen ? (
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-fd-muted-foreground" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-fd-muted-foreground" />
              )
            ) : (
              <span className="w-3.5 shrink-0" />
            )}
            {isDir ? (
              isOpen ? (
                <FolderOpen className="h-3.5 w-3.5 shrink-0 text-[var(--rag-doc)]" />
              ) : (
                <Folder className="h-3.5 w-3.5 shrink-0 text-[var(--rag-doc)]" />
              )
            ) : (
              <FileCode2 className="h-3.5 w-3.5 shrink-0 text-[var(--rag-accent)]" />
            )}
            <span className="truncate">{node.name}</span>
          </button>
          {isDir && isOpen && node.children ? renderNodes(node.children, depth + 1) : null}
        </div>
      );
    });

  return (
    <section
      aria-label="Enterprise FAQ RAG Monorepo Explorer"
      className="my-6 overflow-hidden rounded-lg border border-fd-border bg-fd-card"
    >
      <header className="flex flex-wrap items-start justify-between gap-2 border-b border-fd-border px-4 py-3">
        <div>
          <h3 className="m-0 text-base font-semibold text-fd-foreground">
            Interactive Monorepo Explorer —{" "}
            <code className="rounded bg-fd-muted px-1.5 py-0.5 font-mono text-xs">
              enterprise-faq-rag/
            </code>
          </h3>
          <p className="mt-1 mb-0 text-xs text-fd-muted-foreground">
            ចុចលើ Folder ឬ File នីមួយៗដើម្បីមើល Layer Boundary និងទំនួលខុសត្រូវពិតប្រាកដ។
          </p>
        </div>
        <SimulationBadge origin="exact-math" label="PROJECT STRUCTURE" />
      </header>

      <div className="flex flex-wrap gap-2 border-b border-fd-border bg-fd-muted/25 px-4 py-2">
        <button
          type="button"
          onClick={expandAll}
          className="rounded-md border border-fd-border bg-fd-background px-2.5 py-1 text-xs font-medium text-fd-foreground hover:bg-fd-accent"
        >
          Expand All
        </button>
        <button
          type="button"
          onClick={collapseAll}
          className="rounded-md border border-fd-border bg-fd-background px-2.5 py-1 text-xs font-medium text-fd-foreground hover:bg-fd-accent"
        >
          Collapse All
        </button>
      </div>

      <div className="grid gap-4 p-4 lg:grid-cols-[1.25fr_1fr]">
        <div className="max-h-96 overflow-y-auto rounded-md border border-fd-border bg-fd-background p-2">
          {renderNodes(ENTERPRISE_TREE)}
        </div>

        <div className="rounded-md border border-fd-border bg-fd-background p-3.5 text-xs">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--rag-accent)]">
            {selected.layer}
          </div>
          <div className="mt-1 font-mono text-sm font-semibold text-fd-foreground">
            {selected.name}
          </div>
          <p className="mt-2 mb-0 leading-relaxed text-fd-foreground/90">
            {selected.summary}
          </p>
        </div>
      </div>
    </section>
  );
}
