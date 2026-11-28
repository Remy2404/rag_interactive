"use client";

import { FlaskConical, Sigma } from "lucide-react";

export type DataOrigin = "exact-math" | "simulated-toy" | "simulated-projection" | (string & {});

interface SimulationBadgeProps {
  origin: DataOrigin;
  label?: string;
}

const ORIGIN_COPY: Record<
  DataOrigin,
  { defaultLabel: string; styleClass: string; kind: "math" | "sim" }
> = {
  "exact-math": {
    defaultLabel: "EXACT CALCULATION",
    styleClass:
      "border-[var(--rag-match)]/35 bg-[var(--rag-match-soft)] text-[var(--rag-match)]",
    kind: "math",
  },
  "simulated-toy": {
    defaultLabel: "SIMULATED TOY DATA",
    styleClass:
      "border-[var(--rag-doc)]/35 bg-[var(--rag-doc-soft)] text-[var(--rag-doc)]",
    kind: "sim",
  },
  "simulated-projection": {
    defaultLabel: "SIMULATED 2D PROJECTION",
    styleClass:
      "border-[var(--rag-doc)]/35 bg-[var(--rag-doc-soft)] text-[var(--rag-doc)]",
    kind: "sim",
  },
};

export function SimulationBadge({ origin, label }: SimulationBadgeProps) {
  const cfg = ORIGIN_COPY[origin as keyof typeof ORIGIN_COPY] ?? {
    defaultLabel: String(origin),
    styleClass: ORIGIN_COPY["simulated-toy"].styleClass,
    kind: "sim" as const,
  };
  const Icon = cfg.kind === "math" ? Sigma : FlaskConical;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium tracking-wide ${cfg.styleClass}`}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{label ?? cfg.defaultLabel}</span>
    </span>
  );
}
