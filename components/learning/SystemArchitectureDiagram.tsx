"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { SimulationBadge } from "./SimulationBadge";
import { useSafeReducedMotion } from "./useSafeReducedMotion";

type FlowMode = "overview" | "query" | "ingestion";

interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  w: number;
  h: number;
  layer: "client" | "app" | "infra" | "ai";
  flows: readonly FlowMode[];
  responsibilities: readonly string[];
  stack: string;
}

const ARCH_NODES: readonly ArchNode[] = [
  {
    id: "clients",
    label: "Client Applications",
    sublabel: "Web · Chat Widget · Admin",
    x: 24,
    y: 28,
    w: 224,
    h: 68,
    layer: "client",
    flows: ["overview", "query", "ingestion"],
    responsibilities: [
      "Public FAQ Chat & Embeddable Widget",
      "Admin Knowledge Review & Publishing UI",
      "Sends HTTPS requests (never holds DB/LLM keys)",
    ],
    stack: "Browser / External Sites",
  },
  {
    id: "nextjs",
    label: "Next.js Frontend",
    sublabel: "TypeScript · App Router",
    x: 348,
    y: 28,
    w: 224,
    h: 68,
    layer: "client",
    flows: ["overview", "query", "ingestion"],
    responsibilities: [
      "Server/Client UI rendering & streaming chat display",
      "Admin upload, version diff & emergency unpublish",
      "Typed API client to FastAPI backend",
    ],
    stack: "Primary: Next.js + TypeScript",
  },
  {
    id: "fastapi",
    label: "FastAPI Backend",
    sublabel: "REST API · Auth · Rate Limit",
    x: 672,
    y: 28,
    w: 224,
    h: 68,
    layer: "app",
    flows: ["overview", "query", "ingestion"],
    responsibilities: [
      "Session/JWT validation & RBAC checks",
      "Synchronous query orchestration & citation validation",
      "Enqueues async ingestion jobs to Redis",
    ],
    stack: "Primary: FastAPI (Modular Monolith)",
  },
  {
    id: "s3",
    label: "S3 Object Storage",
    sublabel: "Raw PDF · DOCX · SHA-256",
    x: 24,
    y: 168,
    w: 224,
    h: 68,
    layer: "infra",
    flows: ["overview", "ingestion"],
    responsibilities: [
      "Stores immutable source files keyed by SHA-256 hash",
      "Decouples large binary uploads from PostgreSQL rows",
    ],
    stack: "Primary: S3-compatible (MinIO / AWS S3)",
  },
  {
    id: "redis",
    label: "Redis Broker & Cache",
    sublabel: "Job Queue · Rate Limit · Cache",
    x: 348,
    y: 168,
    w: 224,
    h: 68,
    layer: "infra",
    flows: ["overview", "query", "ingestion"],
    responsibilities: [
      "Delivers ingestion tasks from FastAPI to Celery workers",
      "Sliding-window rate limiting & short-TTL query cache",
    ],
    stack: "Primary: Redis",
  },
  {
    id: "services",
    label: "Application Services",
    sublabel: "Ingestion · Retrieval · Publishing",
    x: 672,
    y: 168,
    w: 224,
    h: 68,
    layer: "app",
    flows: ["overview", "query", "ingestion"],
    responsibilities: [
      "Retrieval Service: Query embed + pgvector + FTS",
      "Generation Service: Deterministic prompt & LangChain",
      "Publishing Service: Draft → Approved → Published",
    ],
    stack: "Service + Repository Layers",
  },
  {
    id: "celery",
    label: "Celery Worker",
    sublabel: "Docling · OCR · HybridChunker",
    x: 24,
    y: 308,
    w: 224,
    h: 68,
    layer: "app",
    flows: ["overview", "ingestion"],
    responsibilities: [
      "Downloads raw files from S3 & parses with Docling + OCR",
      "Chunks via HybridChunker & generates batch embeddings",
      "Writes draft knowledge_versions & chunks to PostgreSQL",
    ],
    stack: "Primary: Celery + Docling + Sentence Transformers",
  },
  {
    id: "postgres",
    label: "PostgreSQL + pgvector",
    sublabel: "12 Tables · HNSW · FTS · Alembic",
    x: 348,
    y: 308,
    w: 224,
    h: 68,
    layer: "infra",
    flows: ["overview", "query", "ingestion"],
    responsibilities: [
      "Stores users, versions, chunks, sessions, gaps & audit logs",
      "HNSW cosine similarity search + published_version_id filter",
      "PostgreSQL tsvector Full-Text Search for Hybrid retrieval",
    ],
    stack: "Primary: PostgreSQL + pgvector + Alembic",
  },
  {
    id: "ai",
    label: "AI Integrations & Ops",
    sublabel: "OpenRouter · LangChain · Langfuse",
    x: 672,
    y: 308,
    w: 224,
    h: 68,
    layer: "ai",
    flows: ["overview", "query", "ingestion"],
    responsibilities: [
      "Primary: Sentence Transformers (embeddings), LangChain + OpenRouter (LLM), Langfuse (tracing), Ragas (eval)",
      "Optional: Cross-Encoder reranking over top-K candidates",
    ],
    stack: "Primary + Optional AI Stack",
  },
];

interface ArchEdge {
  id: string;
  d: string;
  labelX: number;
  labelY: number;
  label: string;
  dashed?: boolean;
  flows: readonly FlowMode[];
}

const ARCH_EDGES: readonly ArchEdge[] = [
  {
    id: "c-n",
    d: "M 248,62 H 344",
    labelX: 296,
    labelY: 46,
    label: "HTTPS",
    flows: ["overview", "query", "ingestion"],
  },
  {
    id: "n-f",
    d: "M 572,62 H 668",
    labelX: 620,
    labelY: 46,
    label: "REST / SSE",
    flows: ["overview", "query", "ingestion"],
  },
  {
    id: "f-s",
    d: "M 820,96 V 164",
    labelX: 856,
    labelY: 130,
    label: "DI",
    flows: ["overview", "query", "ingestion"],
  },
  {
    id: "f-rd",
    d: "M 760,96 V 128 Q 760,136 752,136 H 468 Q 460,136 460,144 V 164",
    labelX: 604,
    labelY: 120,
    label: "ENQUEUE",
    dashed: true,
    flows: ["overview", "ingestion"],
  },
  {
    id: "f-s3",
    d: "M 700,96 V 112 Q 700,120 692,120 H 144 Q 136,120 136,128 V 164",
    labelX: 296,
    labelY: 104,
    label: "PUT OBJECT",
    dashed: true,
    flows: ["overview", "ingestion"],
  },
  {
    id: "s3-cw",
    d: "M 136,236 V 304",
    labelX: 180,
    labelY: 270,
    label: "FETCH RAW",
    dashed: true,
    flows: ["overview", "ingestion"],
  },
  {
    id: "rd-cw",
    d: "M 420,236 V 264 Q 420,272 412,272 H 200 Q 192,272 192,280 V 304",
    labelX: 296,
    labelY: 256,
    label: "CONSUME",
    dashed: true,
    flows: ["overview", "ingestion"],
  },
  {
    id: "cw-pg",
    d: "M 248,342 H 344",
    labelX: 296,
    labelY: 326,
    label: "UPSERT",
    dashed: true,
    flows: ["overview", "ingestion"],
  },
  {
    id: "s-pg",
    d: "M 744,236 V 264 Q 744,272 736,272 H 504 Q 496,272 496,280 V 304",
    labelX: 620,
    labelY: 256,
    label: "PGVECTOR+FTS",
    flows: ["overview", "query"],
  },
  {
    id: "s-ai",
    d: "M 820,236 V 304",
    labelX: 864,
    labelY: 270,
    label: "LLM / TRACE",
    flows: ["overview", "query"],
  },
  {
    id: "cw-ai",
    d: "M 136,376 V 404 Q 136,412 144,412 H 776 Q 784,412 784,404 V 380",
    labelX: 460,
    labelY: 396,
    label: "DOCLING+EMBED",
    dashed: true,
    flows: ["overview", "ingestion"],
  },
];

function layerColor(layer: ArchNode["layer"]): string {
  switch (layer) {
    case "client":
      return "var(--rag-query)";
    case "app":
      return "var(--rag-accent)";
    case "infra":
      return "var(--rag-doc)";
    case "ai":
      return "var(--rag-match)";
  }
}

export function SystemArchitectureDiagram() {
  const prefersReducedMotion = useSafeReducedMotion();
  const [flow, setFlow] = useState<FlowMode>("overview");
  const [selectedId, setSelectedId] = useState<string>("services");

  const activeNode =
    ARCH_NODES.find((n) => n.id === selectedId) ?? ARCH_NODES[0];

  return (
    <section
      aria-label="Enterprise FAQ RAG System Architecture Diagram"
      className="my-6 overflow-hidden rounded-lg border border-fd-border bg-fd-card"
    >
      <header className="flex flex-wrap items-start justify-between gap-2 border-b border-fd-border px-4 py-3">
        <div>
          <h3 className="m-0 text-base font-semibold text-fd-foreground">
            High-Level System Architecture — Modular Monolith + Async Workers
          </h3>
          <p className="mt-1 mb-0 text-xs text-fd-muted-foreground">
            ចុចលើ Node នីមួយៗ ឬប្តូរ Flow Filter ដើម្បីមើលទំនួលខុសត្រូវរវាង Sync Query និង Async Ingestion។
          </p>
        </div>
        <SimulationBadge origin="simulated-toy" label="SYSTEM ARCHITECTURE" />
      </header>

      <div className="flex flex-wrap gap-1.5 border-b border-fd-border bg-fd-muted/25 px-4 py-2">
        {(
          [
            { id: "overview", label: "All Layers" },
            { id: "query", label: "Sync Query Path" },
            { id: "ingestion", label: "Async Ingestion Path" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFlow(tab.id)}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              flow === tab.id
                ? "bg-fd-primary text-fd-primary-foreground"
                : "border border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-4 p-4">
        <div className="overflow-x-auto rounded-md border border-fd-border bg-fd-background">
          <svg
            viewBox="0 0 920 444"
            className="block h-auto w-full min-w-[820px]"
            role="img"
            aria-labelledby="sys-arch-title sys-arch-desc"
          >
            <title id="sys-arch-title">Enterprise FAQ RAG System Architecture</title>
            <desc id="sys-arch-desc">
              Layered system architecture showing synchronous query routing through FastAPI, Application Services, PostgreSQL + pgvector, and AI Integrations alongside asynchronous Celery, Redis, and S3 ingestion.
            </desc>
            <defs>
              <marker
                id="arch-arrow"
                markerWidth="8"
                markerHeight="6"
                refX="7"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 8 3, 0 6" fill="var(--color-fd-muted-foreground, #64748b)" />
              </marker>
              <marker
                id="arch-arrow-accent"
                markerWidth="8"
                markerHeight="6"
                refX="7"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 8 3, 0 6" fill="var(--rag-accent, #1d4ed8)" />
              </marker>
            </defs>

            <rect width="100%" height="100%" fill="var(--color-fd-background, #f5f5f5)" />

            {ARCH_EDGES.map((edge) => {
              const active = edge.flows.includes(flow);
              const maskWidth = Math.max(28, Math.ceil((edge.label.length * 5.2 + 12) / 4) * 4);
              return (
                <g key={edge.id} opacity={active ? 1 : 0.2}>
                  <path
                    d={edge.d}
                    fill="none"
                    stroke={active ? "var(--rag-accent, #1d4ed8)" : "var(--color-fd-muted-foreground, #64748b)"}
                    strokeWidth={active ? 1.5 : 1}
                    strokeDasharray={edge.dashed ? "5,4" : undefined}
                    markerEnd={active ? "url(#arch-arrow-accent)" : "url(#arch-arrow)"}
                  />
                  <rect
                    x={edge.labelX - maskWidth / 2}
                    y={edge.labelY - 7}
                    width={maskWidth}
                    height={14}
                    rx={2}
                    fill="var(--color-fd-background, #f5f5f5)"
                  />
                  <text
                    x={edge.labelX}
                    y={edge.labelY + 3}
                    textAnchor="middle"
                    fill={active ? "var(--rag-accent, #1d4ed8)" : "var(--color-fd-muted-foreground, #64748b)"}
                    fontSize={8}
                    fontWeight={600}
                    letterSpacing="0.06em"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}

            {ARCH_NODES.map((node) => {
              const inFlow = node.flows.includes(flow);
              const isSelected = activeNode.id === node.id;
              const accent = layerColor(node.layer);

              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedId(node.id)}
                  className="cursor-pointer"
                >
                  <motion.rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={node.h}
                    rx={8}
                    fill="var(--color-fd-background)"
                    stroke={isSelected ? accent : "var(--rag-border)"}
                    strokeWidth={isSelected ? 2.2 : 1.2}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: inFlow ? 1 : 0.25 }
                    }
                    transition={{ duration: 0.18 }}
                  />
                  <rect
                    x={node.x}
                    y={node.y}
                    width={5}
                    height={node.h}
                    rx={2}
                    fill={accent}
                    opacity={inFlow ? 1 : 0.25}
                  />
                  <text
                    x={node.x + 15}
                    y={node.y + 27}
                    className="fill-fd-foreground text-[13px] font-semibold"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x + 15}
                    y={node.y + 47}
                    className="fill-fd-muted-foreground font-mono text-[10px]"
                  >
                    {node.sublabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="rounded-md border border-fd-border bg-fd-background p-3.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-fd-foreground">
              {activeNode.label}
            </span>
            <span className="rounded border border-fd-border bg-fd-muted px-2 py-0.5 font-mono text-[11px] text-[var(--rag-accent)]">
              {activeNode.stack}
            </span>
          </div>
          <ul className="mt-2 mb-0 list-disc space-y-1 ps-5 text-fd-foreground/90">
            {activeNode.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
