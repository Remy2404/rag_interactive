"use client";

import { useMemo, useState } from "react";
import {
  simulateVectorSearch,
  type SimilarityMetric,
  type VectorSearchDoc,
} from "@/lib/learning/rag-simulations";
import { formatNumber } from "@/lib/learning/vector-math";
import { SimulationBadge } from "./SimulationBadge";

interface QueryPreset {
  id: string;
  label: string;
  vector: readonly [number, number, number];
}

const QUERY_PRESETS: readonly QueryPreset[] = [
  {
    id: "rag-retrieval",
    label: "តើធ្វើដូចម្តេចកាត់បន្ថយ Hallucination ក្នុង LLM?",
    vector: [0.9, 0.7, 0.1],
  },
  {
    id: "indexing-speed",
    label: "របៀបស្វែងរក Vector លឿនជាមួយ HNSW?",
    vector: [0.6, 0.2, 0.9],
  },
  {
    id: "chunk-overlap",
    label: "ហេតុអ្វីត្រូវការ Chunk Overlap?",
    vector: [0.85, 0.5, 0.25],
  },
];

const TOY_CORPUS: readonly VectorSearchDoc[] = [
  {
    id: "doc-1",
    title: "Grounding LLMs with RAG",
    snippet: "Retrieval-Augmented Generation fetches verified passages before generating answers.",
    vector: [0.92, 0.68, 0.12],
  },
  {
    id: "doc-2",
    title: "Long Unnormalized Overview (Norm ≈ 14.2)",
    snippet: "A broad overview touching cloud, databases, and AI embeddings with huge unnormalized weights.",
    vector: [8.0, 6.0, 10.0],
  },
  {
    id: "doc-3",
    title: "HNSW Vector Indexing",
    snippet: "Hierarchical Navigable Small World graphs accelerate approximate nearest neighbor search.",
    vector: [0.58, 0.18, 0.91],
  },
  {
    id: "doc-4",
    title: "Chunking & Overlap Strategy",
    snippet: "Adding 10–20% overlap prevents splitting a sentence across chunk boundaries.",
    vector: [0.84, 0.52, 0.22],
  },
];

export function VectorSearchPlayground() {
  const [presetId, setPresetId] = useState(QUERY_PRESETS[0].id);
  const [metric, setMetric] = useState<SimilarityMetric>("cosine");
  const [topK, setTopK] = useState(3);

  const activeQuery =
    QUERY_PRESETS.find((q) => q.id === presetId) ?? QUERY_PRESETS[0];

  const results = useMemo(
    () => simulateVectorSearch(activeQuery.vector, TOY_CORPUS, metric, topK),
    [activeQuery.vector, metric, topK]
  );

  return (
    <section
      aria-label="Vector Search Playground"
      className="my-6 overflow-hidden rounded-lg border border-fd-border bg-fd-card"
    >
      <header className="flex flex-wrap items-start justify-between gap-2 border-b border-fd-border px-4 py-3">
        <div>
          <h3 className="m-0 text-base font-semibold text-fd-foreground">
            Vector Search Playground — ការរៀបលំដាប់ Top-K
          </h3>
          <p className="mt-1 mb-0 text-xs text-fd-muted-foreground">
            សង្កេតភាពខុសគ្នារវាង Cosine Similarity, Dot Product និង Euclidean Distance លើឯកសារមិនទាន់ Normalize (Doc #2)។
          </p>
        </div>
        <SimulationBadge origin="simulated-toy" label="SIMULATED 3D CORPUS" />
      </header>

      <div className="space-y-4 p-4">
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-fd-muted-foreground">
            ជ្រើសរើសសំណួរ (Simulated Query Vector)
          </div>
          <div className="flex flex-wrap gap-2">
            {QUERY_PRESETS.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => setPresetId(q.id)}
                className={`rounded-md px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                  presetId === q.id
                    ? "bg-fd-primary text-fd-primary-foreground"
                    : "border border-fd-border bg-fd-background text-fd-foreground hover:bg-fd-accent"
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>
          <div className="font-mono text-[11px] text-[var(--rag-query)]">
            Query vector: [{activeQuery.vector.join(", ")}]
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-fd-border bg-fd-background p-3">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Similarity metric">
            {(["cosine", "dot", "euclidean"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMetric(m)}
                className={`rounded-md px-3 py-1 font-mono text-xs font-medium ${
                  metric === m
                    ? "bg-fd-primary text-fd-primary-foreground"
                    : "border border-fd-border bg-fd-card text-fd-muted-foreground"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-mono text-fd-muted-foreground">
            <span>Top-K: {topK}</span>
            <input
              type="range"
              min={1}
              max={TOY_CORPUS.length}
              value={topK}
              onChange={(e) => setTopK(Number(e.target.value))}
              aria-label="Top K results"
            />
          </label>
        </div>

        <ol className="m-0 list-none space-y-2 p-0">
          {results.map((item) => (
            <li
              key={item.doc.id}
              className="rounded-md border border-fd-border bg-fd-background p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-fd-foreground">
                  Rank #{item.rank}: {item.doc.title}
                </span>
                <span className="rounded bg-fd-muted px-2 py-0.5 font-mono text-xs font-semibold text-[var(--rag-match)]">
                  {metric === "euclidean" ? "dist = " : "score = "}
                  {formatNumber(item.score, 4)}
                </span>
              </div>
              <p className="mt-1 mb-1 text-xs text-fd-muted-foreground">
                {item.doc.snippet}
              </p>
              <div className="font-mono text-[11px] text-fd-muted-foreground">
                vec: [{item.doc.vector.join(", ")}]
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
