"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { SimulationBadge, type DataOrigin } from "./SimulationBadge";
import { StepControls, type PlaybackSpeed } from "./StepControls";
import { useSafeReducedMotion } from "./useSafeReducedMotion";

export interface ExplainerStep {
  id?: string;
  title: string;
  explanation?: string;
  description?: string;
  formula?: string;
  inputPreview?: string;
  outputPreview?: string;
  visualBars?: readonly { label: string; value: number; highlight?: boolean; color?: string }[];
  metrics?: readonly { label: string; value: number; highlight?: boolean; color?: string }[];
}

interface AnimatedExplainerProps {
  title: string;
  objective: string;
  steps: readonly ExplainerStep[];
  origin?: DataOrigin;
  intervalMs?: number;
}

export function AnimatedExplainer({
  title,
  objective,
  steps,
  origin = "simulated-toy",
  intervalMs = 2800,
}: AnimatedExplainerProps) {
  const prefersReducedMotion = useSafeReducedMotion();
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);

  const safeSteps = steps.length > 0 ? steps : [];
  const activeStep = safeSteps[Math.min(stepIndex, Math.max(0, safeSteps.length - 1))];

  const handleNext = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(safeSteps.length - 1, prev + 1));
  }, [safeSteps.length]);

  const handlePrev = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setStepIndex(0);
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (!prev && stepIndex >= safeSteps.length - 1) {
        setStepIndex(0);
      }
      return !prev;
    });
  }, [safeSteps.length, stepIndex]);

  useEffect(() => {
    if (!isPlaying || safeSteps.length <= 1) return;
    const delay = Math.max(700, Math.round(intervalMs / speed));
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= safeSteps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, delay);
    return () => window.clearInterval(timer);
  }, [intervalMs, isPlaying, safeSteps.length, speed]);

  if (!activeStep) {
    return (
      <div className="my-6 rounded-lg border border-fd-border bg-fd-card p-4 text-sm text-fd-muted-foreground">
        មិនទាន់មានជំហានសម្រាប់បង្ហាញទេ។
      </div>
    );
  }

  return (
    <section
      aria-label={title}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          handleNext();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          handlePrev();
        }
      }}
      className="my-6 overflow-hidden rounded-lg border border-fd-border bg-fd-card focus-visible:outline-2 focus-visible:outline-[var(--rag-accent)]"
    >
      <header className="flex flex-wrap items-start justify-between gap-2 border-b border-fd-border px-4 py-3">
        <div>
          <h3 className="m-0 text-base font-semibold text-fd-foreground">{title}</h3>
          <p className="mt-1 mb-0 text-xs text-fd-muted-foreground">{objective}</p>
        </div>
        <SimulationBadge origin={origin} />
      </header>

      {/* Step progress rail */}
      <div
        className="flex flex-wrap gap-1.5 border-b border-fd-border bg-fd-muted/25 px-4 py-2"
        role="tablist"
        aria-label="ជំហាននៃដំណើរការ"
      >
        {safeSteps.map((step, idx) => {
          const isActive = idx === stepIndex;
          return (
            <button
              key={step.id ?? `step-${idx}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setIsPlaying(false);
                setStepIndex(idx);
              }}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                isActive
                  ? "bg-fd-primary text-fd-primary-foreground"
                  : "border border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground"
              }`}
            >
              {idx + 1}. {step.title}
            </button>
          );
        })}
      </div>

      {/* Synchronized state panel */}
      <div className="p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.id ?? `active-${stepIndex}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            className="space-y-4"
          >
            <div>
              <h4 className="m-0 text-sm font-semibold text-fd-foreground">
                ជំហានទី {stepIndex + 1}៖ {activeStep.title}
              </h4>
              <p className="mt-1.5 mb-0 text-sm leading-relaxed text-fd-foreground/90">
                {activeStep.explanation ?? activeStep.description}
              </p>
            </div>

            {activeStep.formula ? (
              <div className="rounded-md border border-fd-border bg-fd-muted/40 px-3 py-2 font-mono text-xs text-fd-foreground">
                <span className="mr-2 text-fd-muted-foreground">Formula:</span>
                <span>{activeStep.formula}</span>
              </div>
            ) : null}

            {activeStep.inputPreview || activeStep.outputPreview ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {activeStep.inputPreview ? (
                  <div className="rounded-md border border-fd-border bg-fd-background p-3">
                    <div className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--rag-query)]">
                      Input State
                    </div>
                    <pre className="m-0 overflow-x-auto whitespace-pre-wrap font-mono text-xs text-fd-foreground">
                      {activeStep.inputPreview}
                    </pre>
                  </div>
                ) : null}
                {activeStep.outputPreview ? (
                  <div className="rounded-md border border-fd-border bg-fd-background p-3">
                    <div className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--rag-accent)]">
                      Output State
                    </div>
                    <pre className="m-0 overflow-x-auto whitespace-pre-wrap font-mono text-xs text-fd-foreground">
                      {activeStep.outputPreview}
                    </pre>
                  </div>
                ) : null}
              </div>
            ) : null}

            {(() => {
              const bars = activeStep.visualBars ?? activeStep.metrics;
              if (!bars || bars.length === 0) return null;
              return (
                <div className="space-y-2 rounded-md border border-fd-border bg-fd-background p-3">
                  {bars.map((bar) => {
                    const isPct = bar.value > 1;
                    const pct = Math.max(0, Math.min(100, Math.round(isPct ? bar.value : bar.value * 100)));
                    return (
                      <div key={bar.label} className="space-y-1">
                        <div className="flex items-center justify-between font-mono text-xs">
                          <span className="text-fd-foreground">{bar.label}</span>
                          <span className="text-fd-muted-foreground">
                            {isPct ? `${bar.value}` : bar.value.toFixed(3)}
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-fd-muted">
                          <motion.div
                            initial={prefersReducedMotion ? false : { width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
                            className="h-full rounded-full"
                            style={{
                              backgroundColor:
                                bar.color ?? (bar.highlight ? "var(--rag-match)" : "var(--rag-accent)"),
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </motion.div>
        </AnimatePresence>
      </div>

      <StepControls
        currentStep={stepIndex}
        totalSteps={safeSteps.length}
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
