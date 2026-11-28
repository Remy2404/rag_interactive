"use client";

import { useMemo, useState } from "react";
import {
  simulateChunking,
  type ChunkingStrategy,
} from "@/lib/learning/rag-simulations";
import { SimulationBadge } from "./SimulationBadge";

const DEFAULT_DOCUMENT = `Retrieval-Augmented Generation (RAG) combines an external knowledge base with a language model. Before indexing, long documents are split into smaller chunks so embeddings capture focused meaning.

ប្រសិនបើ chunk ធំពេក ព័ត៌មានសំខាន់អាចលាយឡំគ្នា។ ប្រសិនបើ chunk តូចពេក ឬគ្មាន overlap ប្រយោគសំខាន់អាចត្រូវកាត់ផ្តាច់នៅពាក់កណ្តាលអត្ថន័យ។`;

export function ChunkingPlayground() {
  const [text, setText] = useState(DEFAULT_DOCUMENT);
  const [chunkSize, setChunkSize] = useState(110);
  const [overlap, setOverlap] = useState(25);
  const [strategy, setStrategy] = useState<ChunkingStrategy>("fixed");

  const chunks = useMemo(
    () => simulateChunking(text, chunkSize, overlap, strategy),
    [text, chunkSize, overlap, strategy]
  );

  return (
    <section
      aria-label="Chunking Playground"
      className="my-6 overflow-hidden rounded-lg border border-fd-border bg-fd-card"
    >
      <header className="flex flex-wrap items-start justify-between gap-2 border-b border-fd-border px-4 py-3">
        <div>
          <h3 className="m-0 text-base font-semibold text-fd-foreground">
            Chunking Playground — ការកាត់ឯកសារ និង Overlap
          </h3>
          <p className="mt-1 mb-0 text-xs text-fd-muted-foreground">
            កែប្រែ Chunk Size និង Overlap ដើម្បីមើលពីរបៀបរក្សាបរិបទរវាងកំណាត់អត្ថបទ។
          </p>
        </div>
        <SimulationBadge origin="exact-math" label="DETERMINISTIC CHUNKER" />
      </header>

      <div className="space-y-4 p-4">
        <textarea
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="Document text to chunk"
          className="w-full rounded-md border border-fd-border bg-fd-background p-2.5 text-sm text-fd-foreground"
        />

        <div className="grid gap-3 rounded-md border border-fd-border bg-fd-background p-3 sm:grid-cols-3">
          <label className="space-y-1 text-xs">
            <span className="flex justify-between font-mono text-fd-muted-foreground">
              <span>Chunk Size (chars)</span>
              <span>{chunkSize}</span>
            </span>
            <input
              type="range"
              min={40}
              max={240}
              step={10}
              value={chunkSize}
              onChange={(e) => {
                const next = Number(e.target.value);
                setChunkSize(next);
                if (overlap >= next) setOverlap(Math.max(0, next - 10));
              }}
              className="w-full"
            />
          </label>

          <label className="space-y-1 text-xs">
            <span className="flex justify-between font-mono text-fd-muted-foreground">
              <span>Overlap (chars)</span>
              <span>{overlap}</span>
            </span>
            <input
              type="range"
              min={0}
              max={Math.max(0, chunkSize - 10)}
              step={5}
              value={overlap}
              onChange={(e) => setOverlap(Number(e.target.value))}
              className="w-full"
            />
          </label>

          <div className="flex items-end gap-2">
            {(["fixed", "sentence"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setStrategy(mode)}
                className={`flex-1 rounded-md px-2.5 py-1.5 font-mono text-xs font-medium ${
                  strategy === mode
                    ? "bg-fd-primary text-fd-primary-foreground"
                    : "border border-fd-border bg-fd-card text-fd-muted-foreground"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="font-mono text-xs text-fd-muted-foreground">
          លទ្ធផល៖ {chunks.length} chunks
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {chunks.map((chunk) => (
            <article
              key={chunk.id}
              className="rounded-md border border-fd-border bg-fd-background p-3"
            >
              <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                <span className="font-semibold text-[var(--rag-accent)]">
                  Chunk #{chunk.id}
                </span>
                <span className="text-fd-muted-foreground">
                  [{chunk.start}..{chunk.end}] · overlap {chunk.overlapChars}
                </span>
              </div>
              <p className="m-0 text-xs leading-relaxed text-fd-foreground">
                {chunk.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
