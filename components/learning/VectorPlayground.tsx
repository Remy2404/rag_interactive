"use client";

import { RotateCcw } from "lucide-react";
import { Circle, Coordinates, Line, Mafs, MovablePoint, Text, Vector } from "mafs";
import { useMemo, useState } from "react";
import {
  cosineSimilarity,
  formatNumber,
  magnitude,
  normalizeVector,
  projectVector2,
} from "@/lib/learning/vector-math";
import { SimulationBadge } from "./SimulationBadge";

interface VectorPlaygroundProps {
  title?: string;
  objective?: string;
  initialA?: readonly [number, number];
  initialB?: readonly [number, number];
}

function clampCoord(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(-4.5, Math.min(4.5, Math.round(value * 10) / 10));
}

export function VectorPlayground({
  title = "Vector Playground — មន្ទីរពិសោធន៍វ៉ិចទ័រ 2D",
  objective = "អូសចំណុច A និង B ឬបញ្ចូលលេខដើម្បីមើលប្រវែង (Magnitude), ផលគុណស្កាលែ (Dot Product) និង Projection។",
  initialA = [3, 2],
  initialB = [1.5, 3.2],
}: VectorPlaygroundProps) {
  const [vecA, setVecA] = useState<[number, number]>([initialA[0], initialA[1]]);
  const [vecB, setVecB] = useState<[number, number]>([initialB[0], initialB[1]]);
  const [showSum, setShowSum] = useState(false);
  const [showProjection, setShowProjection] = useState(true);
  const [showUnit, setShowUnit] = useState(false);

  const metrics = useMemo(() => {
    const analysis = cosineSimilarity(vecA, vecB);
    const sum: [number, number] = [vecA[0] + vecB[0], vecA[1] + vecB[1]];
    const proj = projectVector2(vecA, vecB);
    const unitA = normalizeVector(vecA);
    const unitB = normalizeVector(vecB);
    return {
      analysis,
      sum,
      proj: [proj[0], proj[1]] as [number, number],
      normA: magnitude(vecA),
      normB: magnitude(vecB),
      unitA: [unitA.vector[0], unitA.vector[1]] as [number, number],
      unitB: [unitB.vector[0], unitB.vector[1]] as [number, number],
    };
  }, [vecA, vecB]);

  const handleReset = () => {
    setVecA([initialA[0], initialA[1]]);
    setVecB([initialB[0], initialB[1]]);
  };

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
        <SimulationBadge origin="exact-math" />
      </header>

      <div className="grid gap-4 p-4 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-3">
          <Mafs
            height={320}
            viewBox={{ x: [-5, 5], y: [-5, 5] }}
            preserveAspectRatio="contain"
          >
            <Coordinates.Cartesian />

            {showUnit ? (
              <Circle
                center={[0, 0]}
                radius={1}
                color="var(--rag-text-muted)"
                strokeStyle="dashed"
                fillOpacity={0}
                weight={1.2}
              />
            ) : null}

            {showProjection && !metrics.analysis.isZeroVector ? (
              <>
                <Line.Segment
                  point1={vecA}
                  point2={metrics.proj}
                  style="dashed"
                  color="var(--rag-text-muted)"
                  weight={1.5}
                />
                <Vector
                  tip={metrics.proj}
                  color="var(--rag-doc)"
                  weight={2.2}
                  opacity={0.85}
                />
              </>
            ) : null}

            {showSum ? (
              <>
                <Line.Segment
                  point1={vecA}
                  point2={metrics.sum}
                  style="dashed"
                  color="var(--rag-text-muted)"
                  opacity={0.6}
                />
                <Line.Segment
                  point1={vecB}
                  point2={metrics.sum}
                  style="dashed"
                  color="var(--rag-text-muted)"
                  opacity={0.6}
                />
                <Vector tip={metrics.sum} color="#7c3aed" weight={2.2} />
                <Text x={metrics.sum[0]} y={metrics.sum[1]} attach="ne" size={12}>
                  A+B
                </Text>
              </>
            ) : null}

            <Vector tip={vecA} color="var(--rag-accent)" weight={3} />
            <Vector tip={vecB} color="var(--rag-query)" weight={3} />

            {showUnit && !metrics.analysis.isZeroVector ? (
              <>
                <Vector tip={metrics.unitA} color="var(--rag-accent)" weight={2} opacity={0.65} />
                <Vector tip={metrics.unitB} color="var(--rag-query)" weight={2} opacity={0.65} />
              </>
            ) : null}

            <MovablePoint
              point={vecA}
              onMove={(pt) => setVecA([clampCoord(pt[0]), clampCoord(pt[1])])}
              color="var(--rag-accent)"
            />
            <MovablePoint
              point={vecB}
              onMove={(pt) => setVecB([clampCoord(pt[0]), clampCoord(pt[1])])}
              color="var(--rag-query)"
            />

            <Text x={vecA[0]} y={vecA[1]} attach="nw" size={13} color="var(--rag-accent)">
              A
            </Text>
            <Text x={vecB[0]} y={vecB[1]} attach="se" size={13} color="var(--rag-query)">
              B
            </Text>
          </Mafs>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-3 text-xs text-fd-foreground">
              <label className="inline-flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={showProjection}
                  onChange={(e) => setShowProjection(e.target.checked)}
                />
                <span>បង្ហាញ Projection (A លើ B)</span>
              </label>
              <label className="inline-flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={showUnit}
                  onChange={(e) => setShowUnit(e.target.checked)}
                />
                <span>បង្ហាញ Unit Circle (‖v‖ = 1)</span>
              </label>
              <label className="inline-flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={showSum}
                  onChange={(e) => setShowSum(e.target.checked)}
                />
                <span>បង្ហាញ A + B</span>
              </label>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-md border border-fd-border bg-fd-background px-2.5 py-1 text-xs font-medium text-fd-foreground hover:bg-fd-accent"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>កំណត់ឡើងវិញ</span>
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {/* Accessible keyboard numeric controls */}
          <div className="space-y-2 rounded-md border border-fd-border bg-fd-background p-3">
            <div className="text-xs font-semibold text-[var(--rag-accent)]">
              Vector A (x, y)
            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="text-xs">
                <span className="font-mono text-fd-muted-foreground">Ax</span>
                <input
                  type="number"
                  min={-4.5}
                  max={4.5}
                  step={0.1}
                  value={vecA[0]}
                  onChange={(e) => setVecA([clampCoord(Number(e.target.value)), vecA[1]])}
                  className="mt-1 w-full rounded border border-fd-border bg-fd-card px-2 py-1 font-mono text-xs"
                />
              </label>
              <label className="text-xs">
                <span className="font-mono text-fd-muted-foreground">Ay</span>
                <input
                  type="number"
                  min={-4.5}
                  max={4.5}
                  step={0.1}
                  value={vecA[1]}
                  onChange={(e) => setVecA([vecA[0], clampCoord(Number(e.target.value))])}
                  className="mt-1 w-full rounded border border-fd-border bg-fd-card px-2 py-1 font-mono text-xs"
                />
              </label>
            </div>

            <div className="pt-2 text-xs font-semibold text-[var(--rag-query)]">
              Vector B (x, y)
            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="text-xs">
                <span className="font-mono text-fd-muted-foreground">Bx</span>
                <input
                  type="number"
                  min={-4.5}
                  max={4.5}
                  step={0.1}
                  value={vecB[0]}
                  onChange={(e) => setVecB([clampCoord(Number(e.target.value)), vecB[1]])}
                  className="mt-1 w-full rounded border border-fd-border bg-fd-card px-2 py-1 font-mono text-xs"
                />
              </label>
              <label className="text-xs">
                <span className="font-mono text-fd-muted-foreground">By</span>
                <input
                  type="number"
                  min={-4.5}
                  max={4.5}
                  step={0.1}
                  value={vecB[1]}
                  onChange={(e) => setVecB([vecB[0], clampCoord(Number(e.target.value))])}
                  className="mt-1 w-full rounded border border-fd-border bg-fd-card px-2 py-1 font-mono text-xs"
                />
              </label>
            </div>
          </div>

          <div className="space-y-2 rounded-md border border-fd-border bg-fd-background p-3 font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-fd-muted-foreground">‖A‖ (Magnitude A)</span>
              <span className="text-fd-foreground">{formatNumber(metrics.normA, 3)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-fd-muted-foreground">‖B‖ (Magnitude B)</span>
              <span className="text-fd-foreground">{formatNumber(metrics.normB, 3)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-fd-muted-foreground">A · B (Dot product)</span>
              <span className="text-fd-foreground">
                {formatNumber(metrics.analysis.dot, 3)}
              </span>
            </div>
            <div className="flex justify-between border-t border-fd-border pt-2">
              <span className="text-fd-muted-foreground">cos(θ)</span>
              <span className="font-semibold text-[var(--rag-match)]">
                {metrics.analysis.isZeroVector
                  ? "Undefined (Zero vector)"
                  : formatNumber(metrics.analysis.similarity, 4)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-fd-muted-foreground">Angle θ</span>
              <span className="text-fd-foreground">
                {metrics.analysis.angleDeg === null
                  ? "—"
                  : `${metrics.analysis.angleDeg.toFixed(1)}°`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
