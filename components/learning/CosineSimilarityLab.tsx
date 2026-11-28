"use client";

import { Coordinates, Mafs, MovablePoint, Plot, Text, Vector } from "mafs";
import { useMemo, useState } from "react";
import {
  cosineSimilarity,
  euclideanDistance,
  formatNumber,
  normalizeVector,
} from "@/lib/learning/vector-math";
import { SimulationBadge } from "./SimulationBadge";

interface PresetCase {
  id: string;
  label: string;
  description: string;
  a: readonly [number, number];
  b: readonly [number, number];
}

const PRESETS: readonly PresetCase[] = [
  {
    id: "scale-invariant",
    label: "ទិសដៅដូចគ្នា ប្រវែងខុសគ្នា",
    description: "ប្រយោគខ្លី [1.5, 1.0] និងប្រយោគវែង [4.5, 3.0] មាន cos(θ) = 1.000 ដូចគ្នា ប៉ុន្តែ Euclidean distance ធំ។",
    a: [1.5, 1.0],
    b: [4.5, 3.0],
  },
  {
    id: "orthogonal",
    label: "មិនទាក់ទងគ្នា (90°)",
    description: "វ៉ិចទ័រកែងគ្នា (Orthogonal) មាន cos(θ) = 0.000 — គ្មានភាពស្រដៀងគ្នាខាងអត្ថន័យ។",
    a: [3.0, 0.0],
    b: [0.0, 3.0],
  },
  {
    id: "opposite",
    label: "ផ្ទុយគ្នា (180°)",
    description: "វ៉ិចទ័រទិសដៅផ្ទុយគ្នាមាន cos(θ) = -1.000។",
    a: [2.5, 1.5],
    b: [-2.5, -1.5],
  },
  {
    id: "zero",
    label: "Zero Vector Edge Case",
    description: "នៅពេលវ៉ិចទ័រណាមួយជា [0, 0] ភាគបែងស្មើ 0 — ប្រព័ន្ធត្រូវការពារការចែកនឹងសូន្យ។",
    a: [0.0, 0.0],
    b: [2.5, 2.0],
  },
];

function snapCoord(value: number): number {
  return Math.max(-4.5, Math.min(4.5, Math.round(value * 10) / 10));
}

export function CosineSimilarityLab() {
  const [vecA, setVecA] = useState<[number, number]>([1.5, 1.0]);
  const [vecB, setVecB] = useState<[number, number]>([4.5, 3.0]);
  const [activePreset, setActivePreset] = useState<string>("scale-invariant");

  const stats = useMemo(() => {
    const cos = cosineSimilarity(vecA, vecB);
    const euclid = euclideanDistance(vecA, vecB);
    const unitA = normalizeVector(vecA);
    const unitB = normalizeVector(vecB);
    const angleA = Math.atan2(vecA[1], vecA[0]);
    const angleB = Math.atan2(vecB[1], vecB[0]);

    let diff = angleB - angleA;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    while (diff < -Math.PI) diff += 2 * Math.PI;

    return {
      cos,
      euclid,
      unitA: [unitA.vector[0], unitA.vector[1]] as [number, number],
      unitB: [unitB.vector[0], unitB.vector[1]] as [number, number],
      arcStart: angleA,
      arcEnd: angleA + diff,
    };
  }, [vecA, vecB]);

  const applyPreset = (preset: PresetCase) => {
    setActivePreset(preset.id);
    setVecA([preset.a[0], preset.a[1]]);
    setVecB([preset.b[0], preset.b[1]]);
  };

  const currentPreset = PRESETS.find((p) => p.id === activePreset);

  return (
    <section
      aria-label="Cosine Similarity Interactive Lab"
      className="my-6 overflow-hidden rounded-lg border border-fd-border bg-fd-card"
    >
      <header className="flex flex-wrap items-start justify-between gap-2 border-b border-fd-border px-4 py-3">
        <div>
          <h3 className="m-0 text-base font-semibold text-fd-foreground">
            Cosine Similarity Lab — ការប្រៀបធៀបមុំ និងប្រវែង
          </h3>
          <p className="mt-1 mb-0 text-xs text-fd-muted-foreground">
            សាកល្បងករណីគំរូ ឬអូសចំណុច A និង B ដើម្បីប្រៀបធៀប Cosine Similarity, Dot Product និង Euclidean Distance។
          </p>
        </div>
        <SimulationBadge origin="exact-math" />
      </header>

      <div className="flex flex-wrap gap-1.5 border-b border-fd-border bg-fd-muted/25 px-4 py-2.5">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyPreset(preset)}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              activePreset === preset.id
                ? "bg-fd-primary text-fd-primary-foreground"
                : "border border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 p-4 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-3">
          <Mafs
            height={320}
            viewBox={{ x: [-5, 5], y: [-5, 5] }}
            preserveAspectRatio="contain"
          >
            <Coordinates.Cartesian />

            {!stats.cos.isZeroVector ? (
              <Plot.Parametric
                domain={[stats.arcStart, stats.arcEnd]}
                xy={(t) => [0.75 * Math.cos(t), 0.75 * Math.sin(t)]}
                color="var(--rag-match)"
                weight={2.5}
              />
            ) : null}

            <Vector tip={vecA} color="var(--rag-accent)" weight={3} />
            <Vector tip={vecB} color="var(--rag-query)" weight={3} />

            {!stats.cos.isZeroVector ? (
              <>
                <Vector
                  tip={stats.unitA}
                  color="var(--rag-accent)"
                  style="dashed"
                  weight={1.8}
                  opacity={0.75}
                />
                <Vector
                  tip={stats.unitB}
                  color="var(--rag-query)"
                  style="dashed"
                  weight={1.8}
                  opacity={0.75}
                />
              </>
            ) : null}

            <MovablePoint
              point={vecA}
              onMove={(pt) => {
                setActivePreset("");
                setVecA([snapCoord(pt[0]), snapCoord(pt[1])]);
              }}
              color="var(--rag-accent)"
            />
            <MovablePoint
              point={vecB}
              onMove={(pt) => {
                setActivePreset("");
                setVecB([snapCoord(pt[0]), snapCoord(pt[1])]);
              }}
              color="var(--rag-query)"
            />

            <Text x={vecA[0]} y={vecA[1]} attach="nw" size={13} color="var(--rag-accent)">
              a
            </Text>
            <Text x={vecB[0]} y={vecB[1]} attach="se" size={13} color="var(--rag-query)">
              b
            </Text>
          </Mafs>

          {currentPreset ? (
            <p className="m-0 rounded-md border border-fd-border bg-fd-background px-3 py-2 text-xs text-fd-foreground/90">
              {currentPreset.description}
            </p>
          ) : null}
        </div>

        <div className="space-y-3">
          <div className="rounded-md border border-fd-border bg-fd-background p-3">
            <div className="text-xs font-medium text-fd-muted-foreground">
              Cosine Similarity Result
            </div>
            <div
              className="mt-1 font-mono text-2xl font-bold"
              style={{
                color: stats.cos.isZeroVector
                  ? "var(--rag-warn)"
                  : stats.cos.similarity >= 0.7
                    ? "var(--rag-match)"
                    : stats.cos.similarity >= 0
                      ? "var(--rag-accent)"
                      : "var(--rag-warn)",
              }}
            >
              {stats.cos.isZeroVector
                ? "Undefined (0/0)"
                : formatNumber(stats.cos.similarity, 4)}
            </div>
            <div className="mt-1 font-mono text-xs text-fd-muted-foreground">
              មុំរវាងវ៉ិចទ័រ θ ={" "}
              {stats.cos.angleDeg === null ? "N/A" : `${stats.cos.angleDeg.toFixed(2)}°`}
            </div>
          </div>

          <div className="space-y-2 rounded-md border border-fd-border bg-fd-background p-3 font-mono text-xs">
            <div className="font-sans text-xs font-semibold text-fd-foreground">
              ជំហានគណនាផ្ទាល់ (Step-by-step Arithmetic)
            </div>
            <div className="text-fd-muted-foreground">
              1) a · b = ({vecA[0].toFixed(1)})({vecB[0].toFixed(1)}) + ({vecA[1].toFixed(1)})(
              {vecB[1].toFixed(1)}) ={" "}
              <span className="text-fd-foreground">{formatNumber(stats.cos.dot, 3)}</span>
            </div>
            <div className="text-fd-muted-foreground">
              2) ‖a‖ ={" "}
              <span className="text-fd-foreground">{formatNumber(stats.cos.normA, 3)}</span> · ‖b‖ ={" "}
              <span className="text-fd-foreground">{formatNumber(stats.cos.normB, 3)}</span>
            </div>
            <div className="text-fd-muted-foreground">
              3) ‖a‖·‖b‖ ={" "}
              <span className="text-fd-foreground">
                {formatNumber(stats.cos.normA * stats.cos.normB, 3)}
              </span>
            </div>
            <div className="border-t border-fd-border pt-2 text-fd-muted-foreground">
              Euclidean Distance ‖a - b‖ ={" "}
              <span className="font-semibold text-[var(--rag-doc)]">
                {formatNumber(stats.euclid, 3)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 rounded-md border border-fd-border bg-fd-background p-3">
            <label className="text-xs">
              <span className="font-mono text-fd-muted-foreground">ax</span>
              <input
                type="number"
                step={0.5}
                min={-4.5}
                max={4.5}
                value={vecA[0]}
                onChange={(e) => {
                  setActivePreset("");
                  setVecA([snapCoord(Number(e.target.value)), vecA[1]]);
                }}
                className="mt-1 w-full rounded border border-fd-border bg-fd-card px-2 py-1 font-mono text-xs"
              />
            </label>
            <label className="text-xs">
              <span className="font-mono text-fd-muted-foreground">ay</span>
              <input
                type="number"
                step={0.5}
                min={-4.5}
                max={4.5}
                value={vecA[1]}
                onChange={(e) => {
                  setActivePreset("");
                  setVecA([vecA[0], snapCoord(Number(e.target.value))]);
                }}
                className="mt-1 w-full rounded border border-fd-border bg-fd-card px-2 py-1 font-mono text-xs"
              />
            </label>
            <label className="text-xs">
              <span className="font-mono text-fd-muted-foreground">bx</span>
              <input
                type="number"
                step={0.5}
                min={-4.5}
                max={4.5}
                value={vecB[0]}
                onChange={(e) => {
                  setActivePreset("");
                  setVecB([snapCoord(Number(e.target.value)), vecB[1]]);
                }}
                className="mt-1 w-full rounded border border-fd-border bg-fd-card px-2 py-1 font-mono text-xs"
              />
            </label>
            <label className="text-xs">
              <span className="font-mono text-fd-muted-foreground">by</span>
              <input
                type="number"
                step={0.5}
                min={-4.5}
                max={4.5}
                value={vecB[1]}
                onChange={(e) => {
                  setActivePreset("");
                  setVecB([vecB[0], snapCoord(Number(e.target.value))]);
                }}
                className="mt-1 w-full rounded border border-fd-border bg-fd-card px-2 py-1 font-mono text-xs"
              />
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}
