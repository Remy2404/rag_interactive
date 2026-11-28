"use client";

import { useMemo, useState } from "react";
import {
  simulateTokenization,
  type TokenizationStrategy,
} from "@/lib/learning/rag-simulations";
import { SimulationBadge } from "./SimulationBadge";

const SAMPLE_INPUTS = [
  {
    label: "Mixed RAG Query",
    value: "RAG ស្វែងរក vector embeddings ដោយប្រើ cosine similarity",
  },
  {
    label: "Khmer Sentence",
    value: "ការស្វែងរកអត្ថបទតាមអត្ថន័យជួយឱ្យម៉ូដែល AI ឆ្លើយបានត្រឹមត្រូវ។",
  },
  {
    label: "English Technical",
    value: "Tokenization splits text into subword units before embedding.",
  },
];

export function TokenizationPlayground() {
  const [text, setText] = useState(SAMPLE_INPUTS[0].value);
  const [strategy, setStrategy] = useState<TokenizationStrategy>("subword");

  const tokens = useMemo(() => simulateTokenization(text, strategy), [text, strategy]);
  const totalBytes = useMemo(() => new TextEncoder().encode(text).length, [text]);

  return (
    <section
      aria-label="Tokenization Playground"
      className="my-6 overflow-hidden rounded-lg border border-fd-border bg-fd-card"
    >
      <header className="flex flex-wrap items-start justify-between gap-2 border-b border-fd-border px-4 py-3">
        <div>
          <h3 className="m-0 text-base font-semibold text-fd-foreground">
            Tokenization Playground — ការបំបែកអត្ថបទជា Tokens
          </h3>
          <p className="mt-1 mb-0 text-xs text-fd-muted-foreground">
            សង្កេតពីរបៀបដែលអក្សរខ្មែរ និងភាសាអង់គ្លេសត្រូវបានបំបែកជា token និងចំនួន byte ខុសគ្នា។
          </p>
        </div>
        <SimulationBadge origin="simulated-toy" label="TOY TOKENIZER" />
      </header>

      <div className="space-y-4 p-4">
        <div className="flex flex-wrap gap-2">
          {SAMPLE_INPUTS.map((sample) => (
            <button
              key={sample.label}
              type="button"
              onClick={() => setText(sample.value)}
              className="rounded-md border border-fd-border bg-fd-background px-2.5 py-1 text-xs font-medium text-fd-foreground hover:bg-fd-accent"
            >
              {sample.label}
            </button>
          ))}
        </div>

        <label className="block space-y-1.5 text-xs">
          <span className="font-medium text-fd-foreground">បញ្ចូលអត្ថបទ (Input Text)</span>
          <textarea
            rows={2}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded-md border border-fd-border bg-fd-background p-2.5 text-sm text-fd-foreground"
            placeholder="វាយអត្ថបទខ្មែរ ឬអង់គ្លេសនៅទីនេះ..."
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" role="group" aria-label="Tokenization strategy">
            {(["subword", "word", "char"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setStrategy(mode)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium ${
                  strategy === mode
                    ? "bg-fd-primary text-fd-primary-foreground"
                    : "border border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 font-mono text-xs text-fd-muted-foreground">
            <span>Tokens: {tokens.length}</span>
            <span>Chars: {Array.from(text).length}</span>
            <span>UTF-8 Bytes: {totalBytes}</span>
          </div>
        </div>

        {tokens.length === 0 ? (
          <div className="rounded-md border border-fd-border bg-fd-background p-4 text-xs text-fd-muted-foreground">
            គ្មាន token ទេ — សូមបញ្ចូលអត្ថបទដើម្បីមើលលទ្ធផល។
          </div>
        ) : (
          <div className="flex flex-wrap gap-1.5 rounded-md border border-fd-border bg-fd-background p-3">
            {tokens.map((tok) => (
              <span
                key={`${tok.index}-${tok.id}`}
                className="inline-flex items-center gap-1.5 rounded border border-fd-border bg-fd-muted/50 px-2 py-1 text-xs"
              >
                <span className="font-mono text-[10px] text-fd-muted-foreground">
                  #{tok.index}
                </span>
                <span className="font-medium text-fd-foreground">{tok.text}</span>
                <span className="font-mono text-[10px] text-[var(--rag-accent)]">
                  [{tok.id}]
                </span>
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
