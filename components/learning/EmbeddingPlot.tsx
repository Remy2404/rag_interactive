"use client";

import { motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  EMBEDDING_TOY_POINTS,
  type EmbeddingToyPoint,
} from "@/lib/learning/rag-simulations";
import { cosineSimilarity, formatNumber } from "@/lib/learning/vector-math";
import { SimulationBadge } from "./SimulationBadge";
import { useSafeReducedMotion } from "./useSafeReducedMotion";

interface EmbeddingPlotProps {
  title?: string;
  objective?: string;
  points?: readonly EmbeddingToyPoint[];
}

const CLUSTER_META: Record<
  EmbeddingToyPoint["cluster"],
  { name: string; color: string; shape: "circle" | "square" | "triangle" }
> = {
  "ai-rag": { name: "AI & RAG", color: "var(--rag-accent)", shape: "circle" },
  "khmer-food": { name: "ម្ហូបខ្មែរ (Food)", color: "var(--rag-doc)", shape: "square" },
  "cloud-infra": { name: "Infrastructure", color: "var(--rag-query)", shape: "triangle" },
};

function toSvgX(x: number): number {
  return 220 + x * 46;
}

function toSvgY(y: number): number {
  return 160 - y * 36;
}

export function EmbeddingPlot({
  title = "ផែនទី 2D Embedding Space (Simulated Projection)",
  objective = "សង្កេតឃើញថាអត្ថបទដែលមានអត្ថន័យស្រដៀងគ្នាប្រមូលផ្តុំនៅជិតគ្នាក្នុងទិសដៅតែមួយ។",
  points = EMBEDDING_TOY_POINTS,
}: EmbeddingPlotProps) {
  const prefersReducedMotion = useSafeReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(points[0]?.id ?? "");
  const [queryCoords, setQueryCoords] = useState<readonly [number, number]>([2.9, 2.5]);

  const ranked = useMemo(() => {
    return points
      .map((pt) => {
        const analysis = cosineSimilarity(queryCoords, pt.coords2d);
        return {
          point: pt,
          similarity: analysis.similarity,
          angleDeg: analysis.angleDeg,
        };
      })
      .sort((a, b) => b.similarity - a.similarity);
  }, [points, queryCoords]);

  const selectedPoint =
    points.find((p) => p.id === selectedId) ?? ranked[0]?.point ?? null;
  const topNeighborIds = new Set(ranked.slice(0, 3).map((r) => r.point.id));

  return (
    <section
      aria-label={title}
      className="my-6 overflow-hidden rounded-lg border border-fd-border bg-fd-card"
    >
      <header className="flex flex-wrap items-start justify-between gap-2 border-b border-fd-border px-4 py-3">
        <div>
          <h3 className="m-0 text-base font-semibold text-fd-foreground">{title}</h3>
          <p className="mt-1 mb-0 text-xs text-fd-muted-foreground">{objective}</p>
        </div>
        <SimulationBadge origin="simulated-projection" />
      </header>

      <div className="grid gap-4 p-4 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-3">
          <div className="overflow-hidden rounded-md border border-fd-border bg-fd-background p-2">
            <svg
              viewBox="0 0 440 320"
              className="h-auto w-full"
              role="img"
              aria-label="2D simulated embedding scatter plot with query vector"
            >
              {/* Grid axes */}
              <line x1="20" y1="160" x2="420" y2="160" stroke="var(--rag-border)" strokeWidth="1" />
              <line x1="220" y1="20" x2="220" y2="300" stroke="var(--rag-border)" strokeWidth="1" />
              <text x="404" y="152" className="fill-fd-muted-foreground font-mono text-[10px]">
                dim-1
              </text>
              <text x="228" y="30" className="fill-fd-muted-foreground font-mono text-[10px]">
                dim-2
              </text>

              {/* Query vector from origin */}
              <motion.line
                x1={220}
                y1={160}
                x2={toSvgX(queryCoords[0])}
                y2={toSvgY(queryCoords[1])}
                stroke="var(--rag-match)"
                strokeWidth={2.2}
                strokeDasharray="5 3"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { x2: toSvgX(queryCoords[0]), y2: toSvgY(queryCoords[1]) }
                }
              />
              <circle
                cx={toSvgX(queryCoords[0])}
                cy={toSvgY(queryCoords[1])}
                r={6}
                fill="var(--rag-match)"
              />
              <text
                x={toSvgX(queryCoords[0]) + 8}
                y={toSvgY(queryCoords[1]) - 6}
                className="fill-[var(--rag-match)] font-mono text-[11px] font-semibold"
              >
                Query [{queryCoords[0].toFixed(1)}, {queryCoords[1].toFixed(1)}]
              </text>

              {/* Concept points */}
              {points.map((pt) => {
                const cx = toSvgX(pt.coords2d[0]);
                const cy = toSvgY(pt.coords2d[1]);
                const meta = CLUSTER_META[pt.cluster];
                const isSelected = selectedPoint?.id === pt.id;
                const isTopMatch = topNeighborIds.has(pt.id);

                return (
                  <g
                    key={pt.id}
                    onClick={() => setSelectedId(pt.id)}
                    className="cursor-pointer"
                  >
                    {isTopMatch ? (
                      <line
                        x1={toSvgX(queryCoords[0])}
                        y1={toSvgY(queryCoords[1])}
                        x2={cx}
                        y2={cy}
                        stroke="var(--rag-match)"
                        strokeOpacity={0.35}
                        strokeWidth={1.2}
                      />
                    ) : null}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 8 : 5.5}
                      fill={meta.color}
                      stroke="var(--color-fd-background)"
                      strokeWidth={2}
                    />
                    <text
                      x={cx + 9}
                      y={cy + 3}
                      className={`text-[10px] ${
                        isSelected
                          ? "fill-fd-foreground font-semibold"
                          : "fill-fd-muted-foreground"
                      }`}
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="grid gap-3 rounded-md border border-fd-border bg-fd-background p-3 sm:grid-cols-2">
            <label className="space-y-1 text-xs">
              <span className="flex justify-between font-mono text-fd-muted-foreground">
                <span>Query X</span>
                <span>{queryCoords[0].toFixed(1)}</span>
              </span>
              <input
                type="range"
                min={-3.5}
                max={3.5}
                step={0.1}
                value={queryCoords[0]}
                onChange={(e) =>
                  setQueryCoords([Number(e.target.value), queryCoords[1]])
                }
                className="w-full"
                aria-label="Query X coordinate"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="flex justify-between font-mono text-fd-muted-foreground">
                <span>Query Y</span>
                <span>{queryCoords[1].toFixed(1)}</span>
              </span>
              <input
                type="range"
                min={-3.5}
                max={3.5}
                step={0.1}
                value={queryCoords[1]}
                onChange={(e) =>
                  setQueryCoords([queryCoords[0], Number(e.target.value)])
                }
                className="w-full"
                aria-label="Query Y coordinate"
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-3 text-xs text-fd-muted-foreground">
            {Object.entries(CLUSTER_META).map(([key, meta]) => (
              <span key={key} className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: meta.color }}
                  aria-hidden="true"
                />
                <span>{meta.name}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {selectedPoint ? (
            <div className="rounded-md border border-fd-border bg-fd-background p-3">
              <div className="text-xs font-medium text-fd-muted-foreground">
                ចំណុចដែលបានជ្រើស (Selected Point)
              </div>
              <div className="mt-1 text-sm font-semibold text-fd-foreground">
                {selectedPoint.label}
              </div>
              <p className="mt-1 mb-2 text-xs text-fd-muted-foreground">
                {selectedPoint.khmerNote}
              </p>
              <div className="font-mono text-[11px] text-fd-foreground">
                2D: [{selectedPoint.coords2d.join(", ")}] · 4D toy: [
                {selectedPoint.vector4d.join(", ")}]
              </div>
            </div>
          ) : null}

          <div className="rounded-md border border-fd-border bg-fd-background p-3">
            <div className="mb-2 text-xs font-semibold text-fd-foreground">
              លំដាប់ភាពស្រដៀងតាម Cosine (Top Matches)
            </div>
            <ul className="m-0 list-none space-y-1.5 p-0">
              {ranked.slice(0, 5).map(({ point, similarity, angleDeg }, idx) => (
                <li key={point.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(point.id)}
                    className={`flex w-full items-center justify-between rounded px-2 py-1.5 text-left text-xs transition-colors ${
                      selectedPoint?.id === point.id
                        ? "bg-fd-muted font-medium text-fd-foreground"
                        : "hover:bg-fd-muted/60 text-fd-foreground/90"
                    }`}
                  >
                    <span className="truncate pr-2">
                      #{idx + 1} {point.label}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-[var(--rag-match)]">
                      {formatNumber(similarity, 3)} (
                      {angleDeg === null ? "—" : `${angleDeg.toFixed(1)}°`})
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
