"use client";

import { useState } from "react";
import { SimulationBadge } from "./SimulationBadge";

interface TableDef {
  name: string;
  domain: "knowledge" | "chat" | "ops";
  x: number;
  y: number;
  pk: string;
  columns: readonly string[];
  relations: readonly string[];
  purpose: string;
}

const CARD_W = 198;
const CARD_H = 74;

const ER_TABLES: readonly TableDef[] = [
  {
    name: "users",
    domain: "ops",
    x: 20,
    y: 22,
    pk: "id (UUID)",
    columns: ["id UUID PK", "email TEXT UNIQUE", "role ENUM(admin,reviewer,user)", "is_active BOOL"],
    relations: ["knowledge_items", "knowledge_versions", "chat_sessions", "audit_logs"],
    purpose: "ផ្ទុកអត្តសញ្ញាណ និង Role (RBAC) សម្រាប់ Admin Review, Publishing និង Chat Sessions។",
  },
  {
    name: "categories",
    domain: "knowledge",
    x: 247,
    y: 22,
    pk: "id (UUID)",
    columns: ["id UUID PK", "slug TEXT UNIQUE", "name TEXT", "parent_id UUID FK"],
    relations: ["knowledge_items"],
    purpose: "ចាត់ថ្នាក់ប្រធានបទ FAQ/Docs ដើម្បីអនុវត្ត Metadata Pre-Filtering។",
  },
  {
    name: "knowledge_items",
    domain: "knowledge",
    x: 474,
    y: 22,
    pk: "id (UUID)",
    columns: [
      "id UUID PK",
      "category_id UUID FK",
      "published_version_id UUID FK?",
      "source_type ENUM(faq,doc)",
      "status ENUM(draft,published,archived)",
    ],
    relations: ["categories", "knowledge_versions", "tags", "ingestion_jobs"],
    purpose: "Logical entity នៃឯកសារ/FAQ មួយ។ published_version_id កំណត់ថាកំណែណាកំពុង Live (អាច Unpublish ភ្លាមៗ)។",
  },
  {
    name: "tags",
    domain: "knowledge",
    x: 701,
    y: 22,
    pk: "id (UUID)",
    columns: ["id UUID PK", "name TEXT UNIQUE", "knowledge_item_tags(M:N)"],
    relations: ["knowledge_items"],
    purpose: "ស្លាកគន្លឹះ (M:N តាម junction table) សម្រាប់ filtering និង analytics grouping។",
  },
  {
    name: "ingestion_jobs",
    domain: "ops",
    x: 20,
    y: 146,
    pk: "id (UUID)",
    columns: [
      "id UUID PK",
      "knowledge_item_id UUID FK",
      "s3_key TEXT",
      "sha256 TEXT",
      "celery_task_id TEXT",
      "status ENUM(queued,running,done,failed)",
    ],
    relations: ["knowledge_items", "knowledge_versions"],
    purpose: "តាមដាន Celery background job, Idempotency key (sha256) និង error traceback។",
  },
  {
    name: "knowledge_versions",
    domain: "knowledge",
    x: 247,
    y: 146,
    pk: "id (UUID)",
    columns: [
      "id UUID PK",
      "knowledge_item_id UUID FK",
      "version_number INT",
      "approval_status ENUM(draft,approved,retired)",
      "reviewed_by UUID FK",
      "raw_markdown TEXT",
    ],
    relations: ["knowledge_items", "chunks", "users", "ingestion_jobs"],
    purpose: "រក្សាប្រវត្តិគ្រប់កំណែនៃឯកសារ ដើម្បី Review មុន Publish និង Rollback ដោយគ្មាន Downtime។",
  },
  {
    name: "chunks",
    domain: "knowledge",
    x: 474,
    y: 146,
    pk: "id (UUID)",
    columns: [
      "id UUID PK",
      "version_id UUID FK",
      "chunk_index INT",
      "content TEXT",
      "embedding vector(1024) [HNSW]",
      "search_tsv tsvector [GIN]",
      "metadata JSONB",
    ],
    relations: ["knowledge_versions"],
    purpose: "ផ្ទុក Chunk text, pgvector embedding (HNSW cosine) និង PostgreSQL FTS tsvector ភ្ជាប់នឹង version_id។",
  },
  {
    name: "audit_logs",
    domain: "ops",
    x: 701,
    y: 146,
    pk: "id (UUID)",
    columns: ["id UUID PK", "actor_id UUID FK", "action TEXT", "target_id UUID", "diff JSONB", "created_at TIMESTAMPTZ"],
    relations: ["users"],
    purpose: "កត់ត្រាការបង្ហោះ អនុម័ត និង Emergency Unpublish ទាំងអស់សម្រាប់ Compliance។",
  },
  {
    name: "chat_sessions",
    domain: "chat",
    x: 20,
    y: 270,
    pk: "id (UUID)",
    columns: ["id UUID PK", "user_id UUID FK?", "channel ENUM(web,widget)", "language VARCHAR(8)", "created_at TIMESTAMPTZ"],
    relations: ["users", "messages"],
    purpose: "តំណាងវគ្គសន្ទនានៅលើ Public Chat ឬ Embeddable Widget។",
  },
  {
    name: "messages",
    domain: "chat",
    x: 247,
    y: 270,
    pk: "id (UUID)",
    columns: [
      "id UUID PK",
      "session_id UUID FK",
      "role ENUM(user,assistant)",
      "content TEXT",
      "cited_chunk_ids UUID[]",
      "trace_id TEXT",
    ],
    relations: ["chat_sessions", "feedback", "knowledge_gaps"],
    purpose: "រក្សាសំណួរ ចម្លើយ grounded citations និង Langfuse trace_id។",
  },
  {
    name: "feedback",
    domain: "chat",
    x: 474,
    y: 270,
    pk: "id (UUID)",
    columns: ["id UUID PK", "message_id UUID FK", "rating SMALLINT (+1/-1)", "reason TEXT", "created_at TIMESTAMPTZ"],
    relations: ["messages"],
    purpose: "ប្រមូល Thumbs-up/down ពីអ្នកប្រើដើម្បីវាយតម្លៃគុណភាពចម្លើយ និងបង្កើត Golden Eval cases។",
  },
  {
    name: "knowledge_gaps",
    domain: "chat",
    x: 701,
    y: 270,
    pk: "id (UUID)",
    columns: [
      "id UUID PK",
      "message_id UUID FK",
      "question TEXT",
      "max_similarity FLOAT",
      "status ENUM(open,resolved)",
    ],
    relations: ["messages"],
    purpose: "កត់ត្រាសំណួរដែល Retrieval រកមិនឃើញព័ត៌មានគ្រប់គ្រាន់ (Fallback) ឱ្យ Admin បន្ថែម FAQ ថ្មី។",
  },
];

const ER_EDGES: readonly { from: string; to: string }[] = [
  { from: "categories", to: "knowledge_items" },
  { from: "tags", to: "knowledge_items" },
  { from: "knowledge_items", to: "knowledge_versions" },
  { from: "knowledge_versions", to: "chunks" },
  { from: "ingestion_jobs", to: "knowledge_versions" },
  { from: "users", to: "audit_logs" },
  { from: "users", to: "chat_sessions" },
  { from: "chat_sessions", to: "messages" },
  { from: "messages", to: "feedback" },
  { from: "messages", to: "knowledge_gaps" },
];

function domainAccent(domain: TableDef["domain"]): string {
  switch (domain) {
    case "knowledge":
      return "var(--rag-accent)";
    case "chat":
      return "var(--rag-query)";
    case "ops":
      return "var(--rag-doc)";
  }
}

function buildConnectorPath(fromT: TableDef, toT: TableDef): string {
  const x1 = fromT.x + CARD_W / 2;
  const y1 = fromT.y + CARD_H / 2;
  const x2 = toT.x + CARD_W / 2;
  const y2 = toT.y + CARD_H / 2;

  if (fromT.y === toT.y) {
    // Same row: connect left/right edges cleanly
    const leftToRight = fromT.x < toT.x;
    const sx = leftToRight ? fromT.x + CARD_W : fromT.x;
    const ex = leftToRight ? toT.x : toT.x + CARD_W;
    return `M ${sx} ${y1} L ${ex} ${y2}`;
  }

  // Different rows: orthogonal 2-bend elbow (r=8) through horizontal channel between rows
  const goingDown = fromT.y < toT.y;
  const sy = goingDown ? fromT.y + CARD_H : fromT.y;
  const ey = goingDown ? toT.y : toT.y + CARD_H;
  const cy = Math.round((sy + ey) / 2 / 4) * 4;
  if (Math.abs(x1 - x2) < 2) {
    return `M ${x1},${sy} V ${ey}`;
  }
  const r = Math.min(8, Math.abs(x2 - x1) / 2, Math.abs(cy - sy) / 2);
  const dirX = x2 > x1 ? 1 : -1;
  const dirY = goingDown ? 1 : -1;
  return `M ${x1},${sy} V ${cy - dirY * r} Q ${x1},${cy} ${x1 + dirX * r},${cy} H ${x2 - dirX * r} Q ${x2},${cy} ${x2},${cy + dirY * r} V ${ey}`;
}

export function DatabaseERDiagram() {
  const [selectedName, setSelectedName] = useState<string>("knowledge_items");
  const tableMap = new Map(ER_TABLES.map((t) => [t.name, t]));
  const selected = tableMap.get(selectedName) ?? ER_TABLES[0];

  return (
    <section
      aria-label="PostgreSQL & pgvector ER Diagram"
      className="my-6 overflow-hidden rounded-lg border border-fd-border bg-fd-card"
    >
      <header className="flex flex-wrap items-start justify-between gap-2 border-b border-fd-border px-4 py-3">
        <div>
          <h3 className="m-0 text-base font-semibold text-fd-foreground">
            PostgreSQL + pgvector ER Diagram (12 Core Tables)
          </h3>
          <p className="mt-1 mb-0 text-xs text-fd-muted-foreground">
            ចុចលើ Table ណាមួយដើម្បីមើល Columns, Foreign Keys និងតួនាទីក្នុងប្រព័ន្ធ Enterprise FAQ RAG។
          </p>
        </div>
        <SimulationBadge origin="exact-math" label="SCHEMA BLUEPRINT" />
      </header>

      <div className="space-y-4 p-4">
        <div className="overflow-x-auto rounded-md border border-fd-border bg-fd-muted/20 p-3">
          <svg
            viewBox="0 0 920 368"
            className="h-auto w-full min-w-[780px]"
            role="img"
            aria-labelledby="db-er-title db-er-desc"
          >
            <title id="db-er-title">PostgreSQL and pgvector ER Diagram</title>
            <desc id="db-er-desc">
              Twelve-table relational schema connecting knowledge items, versioned chunks with pgvector embeddings, chat sessions, feedback, and knowledge gaps.
            </desc>
            {ER_EDGES.map((edge) => {
              const fromT = tableMap.get(edge.from);
              const toT = tableMap.get(edge.to);
              if (!fromT || !toT) return null;
              const isRelated =
                selected.name === fromT.name || selected.name === toT.name;
              return (
                <path
                  key={`${edge.from}-${edge.to}`}
                  d={buildConnectorPath(fromT, toT)}
                  fill="none"
                  stroke={isRelated ? "var(--rag-accent)" : "var(--rag-border)"}
                  strokeWidth={isRelated ? 2 : 1}
                  strokeOpacity={isRelated ? 1 : 0.25}
                />
              );
            })}

            {ER_TABLES.map((t) => {
              const isSelected = t.name === selected.name;
              const isNeighbor = selected.relations.includes(t.name);
              const color = domainAccent(t.domain);
              return (
                <g
                  key={t.name}
                  onClick={() => setSelectedName(t.name)}
                  className="cursor-pointer"
                >
                  <rect
                    x={t.x}
                    y={t.y}
                    width={CARD_W}
                    height={CARD_H}
                    rx={8}
                    fill="var(--color-fd-background)"
                    stroke={
                      isSelected
                        ? color
                        : isNeighbor
                          ? "var(--rag-accent)"
                          : "var(--rag-border)"
                    }
                    strokeWidth={isSelected ? 2.2 : isNeighbor ? 1.6 : 1}
                    opacity={isSelected || isNeighbor ? 1 : 0.65}
                  />
                  <rect
                    x={t.x}
                    y={t.y}
                    width={CARD_W}
                    height={25}
                    rx={8}
                    fill={color}
                    fillOpacity={0.14}
                  />
                  <text
                    x={t.x + 12}
                    y={t.y + 17}
                    className="fill-fd-foreground font-mono text-[11.5px] font-semibold"
                  >
                    {t.name}
                  </text>
                  <text
                    x={t.x + 12}
                    y={t.y + 42}
                    className="fill-fd-muted-foreground font-mono text-[10px]"
                  >
                    PK: {t.pk}
                  </text>
                  <text
                    x={t.x + 12}
                    y={t.y + 59}
                    className="fill-fd-muted-foreground font-mono text-[10px]"
                  >
                    {t.columns.length} cols · {t.relations.length} links
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="grid gap-3 rounded-md border border-fd-border bg-fd-background p-3.5 text-xs sm:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="font-mono text-sm font-semibold text-fd-foreground">
              {selected.name}
            </div>
            <p className="mt-1 mb-2 text-fd-foreground/90">{selected.purpose}</p>
            <div className="font-mono text-[11px] text-fd-muted-foreground">
              Related tables: {selected.relations.join(", ")}
            </div>
          </div>
          <div className="rounded border border-fd-border bg-fd-muted/30 p-2.5">
            <div className="mb-1 font-mono text-[11px] font-semibold text-fd-muted-foreground">
              Key Columns
            </div>
            <ul className="m-0 list-none space-y-0.5 p-0 font-mono text-[11px] text-fd-foreground">
              {selected.columns.map((col) => (
                <li key={col}>{col}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
