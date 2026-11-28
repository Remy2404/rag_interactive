"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { SimulationBadge } from "./SimulationBadge";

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
    y: 26,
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
    y: 26,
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
    y: 26,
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
    y: 164,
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
    y: 164,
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
    y: 164,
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
    y: 302,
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
    y: 302,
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
    y: 302,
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
    d: "M 248 60 L 344 60",
    labelX: 296,
    labelY: 50,
    label: "HTTPS",
    flows: ["overview", "query", "ingestion"],
  },
  {
    id: "n-f",
    d: "M 572 60 L 668 60",
    labelX: 620,
    labelY: 50,
    label: "REST / SSE",
    flows: ["overview", "query", "ingestion"],
  },
  {
    id: "f-s",
    d: "M 784 94 L 784 160",
    labelX: 784,
    labelY: 127,
    label: "DI",
    flows: ["overview", "query", "ingestion"],
  },
  {
    id: "f-rd",
    d: "M 728 94 C 728 128, 460 124, 460 160",
    labelX: 594,
    labelY: 123,
    label: "enqueue",
    dashed: true,
    flows: ["overview", "ingestion"],
  },
  {
    id: "f-s3",
    d: "M 700 94 C 700 116, 136 116, 136 160",
    labelX: 296,
    labelY: 116,
    label: "put_object",
    dashed: true,
    flows: ["overview", "ingestion"],
  },
  {
    id: "s3-cw",
    d: "M 136 232 L 136 298",
    labelX: 136,
    labelY: 265,
    label: "fetch raw",
    dashed: true,
    flows: ["overview", "ingestion"],
  },
  {
    id: "rd-cw",
    d: "M 410 232 C 410 264, 192 264, 192 298",
    labelX: 296,
    labelY: 264,
    label: "consume",
    dashed: true,
    flows: ["overview", "ingestion"],
  },
  {
    id: "cw-pg",
    d: "M 248 336 L 344 336",
    labelX: 296,
    labelY: 325,
    label: "upsert",
    dashed: true,
    flows: ["overview", "ingestion"],
  },
  {
    id: "s-pg",
    d: "M 728 232 C 728 264, 514 264, 514 298",
    labelX: 620,
    labelY: 264,
    label: "pgvector + FTS",
    flows: ["overview", "query"],
  },
  {
    id: "s-ai",
    d: "M 784 232 L 784 298",
    labelX: 784,
    labelY: 265,
    label: "LLM / Trace",
    flows: ["overview", "query"],
  },
  {
    id: "cw-ai",
    d: "M 136 370 C 136 408, 784 408, 784 374",
    labelX: 460,
    labelY: 400,
    label: "Docling + Embed",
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
  const prefersReducedMotion = Boolean(useReducedMotion());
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
        <div className="overflow-x-auto rounded-md border border-fd-border bg-fd-muted/20 p-3">
          <svg
            viewBox="0 0 920 422"
            className="h-auto w-full min-w-[700px]"
            role="img"
            aria-label="High-level Enterprise FAQ RAG architecture diagram"
          >
            <defs>
              <marker
                id="arch-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--rag-accent)" />
              </marker>
            </defs>

            {ARCH_EDGES.map((edge) => {
              const active = edge.flows.includes(flow);
              const pillWidth = Math.max(44, edge.label.length * 6.4 + 14);
              return (
                <g key={edge.id} opacity={active ? 1 : 0.14}>
                  <path
                    d={edge.d}
                    fill="none"
                    stroke="var(--rag-accent)"
                    strokeWidth={active ? 1.7 : 1}
                    strokeDasharray={edge.dashed ? "5 3" : undefined}
                    markerEnd="url(#arch-arrow)"
                  />
                  <rect
                    x={edge.labelX - pillWidth / 2}
                    y={edge.labelY - 9}
                    width={pillWidth}
                    height={18}
                    rx={4}
                    fill="var(--color-fd-background)"
                    stroke="var(--rag-border)"
                    strokeWidth={0.8}
                  />
                  <text
                    x={edge.labelX}
                    y={edge.labelY + 3.5}
                    textAnchor="middle"
                    className="fill-fd-muted-foreground font-mono text-[9.5px] font-medium"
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
