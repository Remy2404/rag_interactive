"use client";

import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { SimulationBadge } from "./SimulationBadge";
import { StepControls, type PlaybackSpeed } from "./StepControls";
import { useSafeReducedMotion } from "./useSafeReducedMotion";

interface PipelineStage {
  id: string;
  label: string;
  khmerSummary: string;
  payloadTitle: string;
  payload: string;
}

const HEALTHY_STAGES: readonly PipelineStage[] = [
  {
    id: "query",
    label: "1. User Query",
    khmerSummary: "អ្នកប្រើប្រាស់សួរសំណួរអំពីគោលការណ៍បង្វិលប្រាក់ (Refund Policy)។",
    payloadTitle: "Input Query",
    payload: `"តើក្រុមហ៊ុនអនុញ្ញាតឱ្យសងប្រាក់វិញក្នុងរយៈពេលប៉ុន្មានថ្ងៃ?"`,
  },
  {
    id: "embed",
    label: "2. Query Embedding",
    khmerSummary: "Embedding model បំប្លែងសំណួរទៅជាវ៉ិចទ័រ 1536-dim (បង្ហាញកាត់ខ្លីសម្រាប់ឧទាហរណ៍)។",
    payloadTitle: "Query Vector (Simulated Truncated View)",
    payload: `[0.812, -0.244, 0.531, 0.119, ... , -0.087]`,
  },
  {
    id: "retrieve",
    label: "3. Top-K Retrieval",
    khmerSummary: "Vector database គណនា Cosine Similarity និងទាញយក Top-2 chunks ដែលស្រដៀងបំផុត។",
    payloadTitle: "Retrieved Contexts",
    payload: `[Chunk #14 | cos=0.91] "Customers may request a full refund within 14 days of purchase."\n[Chunk #15 | cos=0.78] "Digital licenses activated after download are non-refundable."`,
  },
  {
    id: "augment",
    label: "4. Prompt Augmentation",
    khmerSummary: "ប្រព័ន្ធបញ្ចូល Retrieved chunks ទៅក្នុង System Prompt មុនបញ្ជូនឱ្យ LLM។",
    payloadTitle: "Final Grounded Prompt",
    payload: `SYSTEM: Answer strictly from CONTEXT.\nCONTEXT: [Chunk #14, Chunk #15]\nUSER: តើក្រុមហ៊ុនអនុញ្ញាតឱ្យសងប្រាក់វិញក្នុងរយៈពេលប៉ុន្មានថ្ងៃ?`,
  },
  {
    id: "generate",
    label: "5. Grounded Answer",
    khmerSummary: "LLM ឆ្លើយផ្អែកលើភស្តុតាងពិតប្រាកដពីឯកសារ មិនស្មានផ្តេសផ្តាស (No hallucination)។",
    payloadTitle: "Simulated Model Response",
    payload: `"អតិថិជនអាចស្នើសុំសងប្រាក់វិញបានក្នុងរយៈពេល ១៤ ថ្ងៃ (14 days) បន្ទាប់ពីទិញ លើកលែងតែ digital license ដែលបាន activate រួច។ [Ref: Chunk #14, #15]"`,
  },
];

const FAILURE_STAGES: readonly PipelineStage[] = [
  HEALTHY_STAGES[0],
  HEALTHY_STAGES[1],
  {
    id: "retrieve",
    label: "3. Top-K Retrieval (Missed!)",
    khmerSummary: "ដោយសារ chunking មិនល្អ ឬ threshold ខ្ពស់ពេក ប្រព័ន្ធទាញខុស chunk អំពី Shipping ជំនួសឱ្យ Refund។",
    payloadTitle: "Retrieved Contexts (Irrelevant)",
    payload: `[Chunk #03 | cos=0.41] "Standard shipping takes 3-5 business days."`,
  },
  {
    id: "augment",
    label: "4. Prompt Augmentation",
    khmerSummary: "LLM ទទួលបានតែបរិបទខុស ឬខ្វះព័ត៌មាន។",
    payloadTitle: "Prompt with Weak Context",
    payload: `SYSTEM: Answer strictly from CONTEXT.\nCONTEXT: [Chunk #03: shipping takes 3-5 days]\nUSER: តើក្រុមហ៊ុនអនុញ្ញាតឱ្យសងប្រាក់វិញក្នុងរយៈពេលប៉ុន្មានថ្ងៃ?`,
  },
  {
    id: "generate",
    label: "5. Safe Abstain / Hallucination Risk",
    khmerSummary: "ប្រសិនបើ prompt ល្អ LLM ត្រូវបដិសេធដោយសុវត្ថិភាព។ បើគ្មាន guardrails LLM អាច hallucinate ចម្លើយក្លែងក្លាយ។",
    payloadTitle: "Expected Safe Fallback",
    payload: `"សុំទោស ឯកសារដែលទាញបានមិនមានព័ត៌មានអំពីគោលការណ៍សងប្រាក់វិញទេ (No refund policy found in retrieved context)។"`,
  },
];

export function RAGPipelineExplorer() {
  const prefersReducedMotion = useSafeReducedMotion();
  const [mode, setMode] = useState<"healthy" | "failure">("healthy");
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);

  const stages = mode === "healthy" ? HEALTHY_STAGES : FAILURE_STAGES;
  const active = stages[Math.min(stepIndex, stages.length - 1)];

  const handleNext = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((p) => Math.min(stages.length - 1, p + 1));
  }, [stages.length]);

  const handlePrev = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((p) => Math.max(0, p - 1));
  }, []);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setStepIndex(0);
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((p) => {
      if (!p && stepIndex >= stages.length - 1) setStepIndex(0);
      return !p;
    });
  }, [stages.length, stepIndex]);

  useEffect(() => {
    if (!isPlaying) return;
    const delay = Math.max(900, Math.round(2800 / speed));
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= stages.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, delay);
    return () => window.clearInterval(timer);
  }, [isPlaying, speed, stages.length]);

  return (
    <section
      aria-label="RAG Pipeline Explorer"
      className="my-6 overflow-hidden rounded-lg border border-fd-border bg-fd-card"
    >
      <header className="flex flex-wrap items-start justify-between gap-2 border-b border-fd-border px-4 py-3">
        <div>
          <h3 className="m-0 text-base font-semibold text-fd-foreground">
            RAG Pipeline Explorer — ដំណើរការពី Query ដល់ Grounded Answer
          </h3>
          <p className="mt-1 mb-0 text-xs text-fd-muted-foreground">
            តាមដានទិន្នន័យឆ្លងកាត់ ៥ ដំណាក់កាល និងប្តូរមើលករណីជោគជ័យធៀបនឹងករណីបរាជ័យនៃ Retrieval។
          </p>
        </div>
        <SimulationBadge origin="simulated-toy" label="SIMULATED RAG TRACE" />
      </header>

      <div className="flex flex-wrap items-center gap-2 border-b border-fd-border bg-fd-muted/25 px-4 py-2">
        <button
          type="button"
          onClick={() => {
            setMode("healthy");
            setIsPlaying(false);
          }}
          className={`rounded-md px-3 py-1 text-xs font-medium ${
            mode === "healthy"
              ? "bg-[var(--rag-match)] text-white"
              : "border border-fd-border bg-fd-background text-fd-muted-foreground"
          }`}
        >
          Healthy Retrieval
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("failure");
            setIsPlaying(false);
          }}
          className={`rounded-md px-3 py-1 text-xs font-medium ${
            mode === "failure"
              ? "bg-[var(--rag-warn)] text-white"
              : "border border-fd-border bg-fd-background text-fd-muted-foreground"
          }`}
        >
          Retrieval Failure Case
        </button>
      </div>

      <div className="space-y-4 p-4">
        <div className="grid gap-2 sm:grid-cols-5">
          {stages.map((stage, idx) => {
            const isCurrent = idx === stepIndex;
            const isPassed = idx < stepIndex;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIndex(idx);
                }}
                className={`rounded-md border px-2.5 py-2 text-left text-xs transition-colors ${
                  isCurrent
                    ? "border-[var(--rag-accent)] bg-[var(--rag-accent-soft)] font-semibold text-fd-foreground"
                    : isPassed
                      ? "border-fd-border bg-fd-muted/40 text-fd-foreground"
                      : "border-fd-border bg-fd-background text-fd-muted-foreground"
                }`}
              >
                {stage.label}
              </button>
            );
          })}
        </div>

        <motion.div
          key={`${mode}-${active.id}`}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
          className="space-y-3 rounded-md border border-fd-border bg-fd-background p-4"
        >
          <p className="m-0 text-sm text-fd-foreground">{active.khmerSummary}</p>
          <div className="rounded border border-fd-border bg-fd-muted/35 p-3">
            <div className="mb-1 font-mono text-[11px] font-semibold text-[var(--rag-accent)]">
              {active.payloadTitle}
            </div>
            <pre className="m-0 overflow-x-auto whitespace-pre-wrap font-mono text-xs text-fd-foreground">
              {active.payload}
            </pre>
          </div>
        </motion.div>
      </div>

      <StepControls
        currentStep={stepIndex}
        totalSteps={stages.length}
        onPrev={handlePrev}
        onNext={handleNext}
        onReset={handleReset}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        speed={speed}
        onSpeedChange={setSpeed}
        reducedMotion={prefersReducedMotion}
      />
    </section>
  );
}
