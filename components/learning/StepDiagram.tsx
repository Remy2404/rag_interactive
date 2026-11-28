"use client";

import { motion } from "motion/react";
import { useEffect, useId, useMemo, useState } from "react";
import {
  computeDiagramLayout,
  type DiagramEdgeKind,
  type DiagramShape,
  type DiagramTreatment,
  type DiagramZoneSpec,
  type LegacyNodeRole,
  type PortSide,
} from "@/lib/learning/diagram-layout";
import { SimulationBadge } from "./SimulationBadge";
import { StepControls, type PlaybackSpeed } from "./StepControls";
import { useSafeReducedMotion } from "./useSafeReducedMotion";

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  subtitle?: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  role?: LegacyNodeRole;
  treatment?: DiagramTreatment;
  shape?: DiagramShape;
  tag?: string;
  focal?: boolean;
}

export interface DiagramEdge {
  id?: string;
  from: string;
  to: string;
  label?: string;
  kind?: DiagramEdgeKind;
  dashed?: boolean;
  fromSide?: PortSide;
  toSide?: PortSide;
}

export interface DiagramStep {
  id?: string;
  title: string;
  explanation?: string;
  description?: string;
  activeNodeIds?: readonly string[];
  activeNodes?: readonly string[];
  activeEdgeIds?: readonly string[];
  activeEdges?: readonly string[];
  formula?: string;
  badge?: string;
}

export interface DiagramLegendItem {
  label: string;
  treatment?: DiagramTreatment;
  dashed?: boolean;
}

interface StepDiagramProps {
  title: string;
  objective: string;
  origin?: string;
  slug?: string;
  nodes: readonly DiagramNode[];
  edges: readonly DiagramEdge[];
  zones?: readonly DiagramZoneSpec[];
  legend?: readonly DiagramLegendItem[];
  steps: readonly DiagramStep[];
  intervalMs?: number;
}

interface TreatmentVisuals {
  fill: string;
  stroke: string;
  strokeWidth: number;
  dash?: string;
  tagBorder: string;
  tagText: string;
}

function getTreatmentVisuals(treatment: DiagramTreatment): TreatmentVisuals {
  switch (treatment) {
    case "focal":
      return {
        fill: "var(--rag-accent-soft, rgba(29, 78, 216, 0.1))",
        stroke: "var(--rag-accent, #1d4ed8)",
        strokeWidth: 1.4,
        tagBorder: "var(--rag-accent, #1d4ed8)",
        tagText: "var(--rag-accent, #1d4ed8)",
      };
    case "input":
      return {
        fill: "var(--rag-query-soft, rgba(15, 118, 110, 0.12))",
        stroke: "var(--rag-query, #0f766e)",
        strokeWidth: 1,
        tagBorder: "var(--rag-query, #0f766e)",
        tagText: "var(--rag-query, #0f766e)",
      };
    case "store":
      return {
        fill: "var(--color-fd-muted, rgba(15, 23, 42, 0.05))",
        stroke: "var(--color-fd-muted-foreground, #64748b)",
        strokeWidth: 1,
        tagBorder: "var(--color-fd-muted-foreground, #64748b)",
        tagText: "var(--color-fd-muted-foreground, #64748b)",
      };
    case "external":
      return {
        fill: "var(--color-fd-card, #ffffff)",
        stroke: "var(--color-fd-muted-foreground, #64748b)",
        strokeWidth: 1,
        tagBorder: "var(--color-fd-muted-foreground, #64748b)",
        tagText: "var(--color-fd-muted-foreground, #64748b)",
      };
    case "optional":
      return {
        fill: "var(--color-fd-background, #f5f5f5)",
        stroke: "var(--color-fd-muted-foreground, #64748b)",
        strokeWidth: 1,
        dash: "4,3",
        tagBorder: "var(--color-fd-muted-foreground, #64748b)",
        tagText: "var(--color-fd-muted-foreground, #64748b)",
      };
    case "security":
      return {
        fill: "var(--rag-accent-soft, rgba(29, 78, 216, 0.1))",
        stroke: "var(--rag-accent, #1d4ed8)",
        strokeWidth: 1.1,
        dash: "4,4",
        tagBorder: "var(--rag-accent, #1d4ed8)",
        tagText: "var(--rag-accent, #1d4ed8)",
      };
    case "backend":
    default:
      return {
        fill: "var(--color-fd-card, #ffffff)",
        stroke: "var(--color-fd-foreground, #0f172a)",
        strokeWidth: 1,
        tagBorder: "var(--color-fd-muted-foreground, #64748b)",
        tagText: "var(--color-fd-muted-foreground, #64748b)",
      };
  }
}

function edgeStrokeColor(kind: DiagramEdgeKind, isActive: boolean): string {
  if (isActive) return "var(--rag-accent, #1d4ed8)";
  switch (kind) {
    case "primary":
      return "var(--rag-accent, #1d4ed8)";
    case "link":
      return "var(--rag-query, #0f766e)";
    case "loop":
    case "dashed":
    case "default":
    default:
      return "var(--color-fd-muted-foreground, #64748b)";
  }
}

export function StepDiagram({
  title,
  objective,
  origin = "SYSTEM WORKFLOW",
  slug,
  nodes,
  edges,
  zones,
  legend,
  steps,
  intervalMs = 2400,
}: StepDiagramProps) {
  const reactId = useId().replace(/:/g, "");
  const prefix = slug ? `${slug.replace(/[^a-zA-Z0-9_-]/g, "-")}-${reactId}` : `dd-${reactId}`;

  const prefersReducedMotion = useSafeReducedMotion();
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);

  const safeSteps = useMemo<readonly DiagramStep[]>(
    () =>
      steps.length > 0
        ? steps
        : [
            {
              id: "overview",
              title: "Architecture Overview",
              explanation: objective,
              activeNodeIds: nodes.map((n) => n.id),
            },
          ],
    [steps, objective, nodes]
  );

  const step = safeSteps[Math.min(currentStep, safeSteps.length - 1)];
  const activeNodesList = step.activeNodeIds ?? step.activeNodes ?? [];
  const activeEdgesList = step.activeEdgeIds ?? step.activeEdges ?? [];
  const stepText = step.explanation ?? step.description ?? "";

  const layout = useMemo(
    () => computeDiagramLayout(nodes, edges, zones),
    [nodes, edges, zones]
  );

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    if (currentStep >= safeSteps.length - 1) {
      const stopTimer = setTimeout(() => setIsPlaying(false), 120);
      return () => clearTimeout(stopTimer);
    }
    const timer = setTimeout(() => {
      setCurrentStep((prev) => Math.min(prev + 1, safeSteps.length - 1));
    }, intervalMs / speed);
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, safeSteps.length, intervalMs, speed, prefersReducedMotion]);

  const handleTogglePlay = () => {
    if (currentStep >= safeSteps.length - 1) {
      setCurrentStep(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      setIsPlaying(false);
      setCurrentStep((prev) => Math.min(safeSteps.length - 1, prev + 1));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setIsPlaying(false);
      setCurrentStep((prev) => Math.max(0, prev - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setIsPlaying(false);
      setCurrentStep(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setIsPlaying(false);
      setCurrentStep(safeSteps.length - 1);
    } else if ((e.key === "r" || e.key === "R") && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      setIsPlaying(false);
      setCurrentStep(0);
    }
  };

  const isAllHighlighted =
    activeNodesList.length === 0 && activeEdgesList.length === 0;

  const defaultLegend: readonly DiagramLegendItem[] = useMemo(() => {
    if (legend && legend.length > 0) return legend;
    const items: DiagramLegendItem[] = [
      { label: "Focal Stage", treatment: "focal" },
      { label: "Service / Step", treatment: "backend" },
      { label: "Data / Index", treatment: "store" },
    ];
    if (layout.edges.some((e) => e.dashed)) {
      items.push({ label: "Async / Feedback", dashed: true });
    }
    return items;
  }, [legend, layout.edges]);

  return (
    <section
      aria-label={title}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="my-6 overflow-hidden rounded-lg border border-fd-border bg-fd-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-primary"
    >
      <header className="flex flex-wrap items-start justify-between gap-2 border-b border-fd-border px-4 py-3">
        <div>
          <h3 className="m-0 text-base font-semibold text-fd-foreground">{title}</h3>
          <p className="mt-1 mb-0 text-xs text-fd-muted-foreground">{objective}</p>
        </div>
        <SimulationBadge origin="simulated-toy" label={origin} />
      </header>

      <div className="p-4">
        <div className="w-full overflow-x-auto rounded-md border border-fd-border/70 bg-fd-background">
          <svg
            viewBox={`0 0 ${layout.viewBoxWidth} ${layout.viewBoxHeight}`}
            role="img"
            aria-labelledby={`${prefix}-title ${prefix}-desc`}
            style={{ minWidth: `${Math.min(layout.viewBoxWidth, 920)}px` }}
            className="block h-auto w-full select-none"
          >
            <title id={`${prefix}-title`}>{title}</title>
            <desc id={`${prefix}-desc`}>{objective}</desc>

            <defs>
              <marker
                id={`${prefix}-arrow`}
                markerWidth="8"
                markerHeight="6"
                refX="7"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 8 3, 0 6" fill="var(--color-fd-muted-foreground, #64748b)" />
              </marker>
              <marker
                id={`${prefix}-arrow-accent`}
                markerWidth="8"
                markerHeight="6"
                refX="7"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 8 3, 0 6" fill="var(--rag-accent, #1d4ed8)" />
              </marker>
              <marker
                id={`${prefix}-arrow-link`}
                markerWidth="8"
                markerHeight="6"
                refX="7"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 8 3, 0 6" fill="var(--rag-query, #0f766e)" />
              </marker>
            </defs>

            {/* 1. Clean editorial paper canvas */}
            <rect width="100%" height="100%" fill="var(--color-fd-background, #f5f5f5)" />

            {/* 2. Optional Zone Containers (drawn behind arrows & nodes) */}
            {layout.zones.map((zone) => (
              <g key={zone.id}>
                <rect
                  x={zone.x}
                  y={zone.y}
                  width={zone.width}
                  height={zone.height}
                  rx={8}
                  fill="var(--color-fd-muted, rgba(15, 23, 42, 0.04))"
                  fillOpacity={0.35}
                  stroke="var(--color-fd-border, rgba(15, 23, 42, 0.16))"
                  strokeWidth={1}
                />
                <rect
                  x={zone.labelRect.x}
                  y={zone.labelRect.y}
                  width={zone.labelRect.width}
                  height={zone.labelRect.height}
                  rx={2}
                  fill="var(--color-fd-background, #f5f5f5)"
                />
                <text
                  x={zone.labelRect.x + zone.labelRect.width / 2}
                  y={zone.labelRect.y + 9}
                  fill="var(--color-fd-muted-foreground, #64748b)"
                  fontSize={7.5}
                  fontWeight={500}
                  letterSpacing="0.14em"
                  textAnchor="middle"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {zone.label}
                </text>
              </g>
            ))}

            {/* 3. Orthogonal Rounded-Elbow Edges + Masked Labels (drawn BEFORE nodes) */}
            {layout.edges.map((edge) => {
              const isHighlighted =
                isAllHighlighted ||
                activeEdgesList.includes(edge.id) ||
                (activeNodesList.includes(edge.from) &&
                  activeNodesList.includes(edge.to));
              const stroke = edgeStrokeColor(edge.kind, isHighlighted);
              const markerId =
                isHighlighted || edge.kind === "primary"
                  ? `${prefix}-arrow-accent`
                  : edge.kind === "link"
                    ? `${prefix}-arrow-link`
                    : `${prefix}-arrow`;

              return (
                <g key={edge.id}>
                  <motion.path
                    d={edge.path}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={isHighlighted ? 1.8 : edge.dashed ? 1 : 1.2}
                    strokeDasharray={edge.dashed ? "5,4" : undefined}
                    strokeOpacity={isHighlighted ? 1 : 0.72}
                    markerEnd={`url(#${markerId})`}
                    initial={false}
                    animate={{
                      strokeOpacity: isHighlighted ? 1 : 0.68,
                      strokeWidth: isHighlighted ? 1.8 : edge.dashed ? 1 : 1.2,
                    }}
                    transition={
                      prefersReducedMotion ? { duration: 0 } : { duration: 0.22 }
                    }
                  />

                  {edge.displayLabel && edge.maskRect ? (
                    <g>
                      <rect
                        x={edge.maskRect.x}
                        y={edge.maskRect.y}
                        width={edge.maskRect.width}
                        height={edge.maskRect.height}
                        rx={2}
                        fill="var(--color-fd-background, #f5f5f5)"
                      />
                      <text
                        x={edge.labelX}
                        y={edge.labelY}
                        fill={
                          isHighlighted
                            ? "var(--rag-accent, #1d4ed8)"
                            : "var(--color-fd-muted-foreground, #64748b)"
                        }
                        fontSize={8}
                        fontWeight={isHighlighted ? 600 : 500}
                        letterSpacing="0.06em"
                        textAnchor="middle"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {edge.displayLabel}
                      </text>
                    </g>
                  ) : null}
                </g>
              );
            })}

            {/* 4. Nodes (opaque paper mask + treatment styling + type eyebrow tag) */}
            {layout.nodes.map((node) => {
              const isActive =
                isAllHighlighted || activeNodesList.includes(node.id);
              const visuals = getTreatmentVisuals(node.treatment);
              const cx = node.x + node.width / 2;
              const hasSub = Boolean(node.displaySublabel);
              const textCenterOffset = hasSub ? 0 : 4;
              const nameStartY =
                node.labelLines.length === 1
                  ? node.y + node.height / 2 + 2 + textCenterOffset
                  : node.y + node.height / 2 - 5 + textCenterOffset;

              const tagW = Math.max(28, Math.ceil((node.tag.length * 5.2 + 10) / 4) * 4);
              const rx = node.shape === "oval" ? Math.round(node.height / 2) : 6;

              return (
                <g
                  key={node.id}
                  onClick={() => {
                    const idx = safeSteps.findIndex((s) =>
                      (s.activeNodeIds ?? s.activeNodes ?? []).includes(node.id)
                    );
                    if (idx >= 0) {
                      setIsPlaying(false);
                      setCurrentStep(idx);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect stage ${node.label}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      const idx = safeSteps.findIndex((s) =>
                        (s.activeNodeIds ?? s.activeNodes ?? []).includes(node.id)
                      );
                      if (idx >= 0) {
                        setIsPlaying(false);
                        setCurrentStep(idx);
                      }
                    }
                  }}
                  className="cursor-pointer focus-visible:outline-none"
                >
                  {/* Step highlight halo when stepping interactively */}
                  {isActive && !isAllHighlighted ? (
                    <rect
                      x={node.x - 4}
                      y={node.y - 4}
                      width={node.width + 8}
                      height={node.height + 8}
                      rx={rx + 2}
                      fill="none"
                      stroke="var(--rag-accent, #1d4ed8)"
                      strokeWidth={1.2}
                      strokeOpacity={0.55}
                    />
                  ) : null}

                  {/* Opaque paper mask prevents connector strokes bleeding through */}
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.width}
                    height={node.height}
                    rx={rx}
                    fill="var(--color-fd-background, #f5f5f5)"
                  />

                  {/* Treatment box */}
                  <motion.rect
                    x={node.x}
                    y={node.y}
                    width={node.width}
                    height={node.height}
                    rx={rx}
                    fill={visuals.fill}
                    stroke={isActive ? visuals.stroke : "var(--color-fd-muted-foreground, #64748b)"}
                    strokeWidth={isActive ? Math.max(visuals.strokeWidth, 1.3) : 1}
                    strokeDasharray={visuals.dash}
                    initial={false}
                    animate={{ opacity: isActive ? 1 : 0.78 }}
                    transition={
                      prefersReducedMotion ? { duration: 0 } : { duration: 0.2 }
                    }
                  />

                  {/* Rectangular type tag (rx=2, top-left) */}
                  <rect
                    x={node.x + 8}
                    y={node.y + 6}
                    width={tagW}
                    height={12}
                    rx={2}
                    fill="transparent"
                    stroke={visuals.tagBorder}
                    strokeOpacity={0.45}
                    strokeWidth={0.8}
                  />
                  <text
                    x={node.x + 8 + tagW / 2}
                    y={node.y + 15}
                    fill={visuals.tagText}
                    fontSize={7}
                    fontWeight={600}
                    letterSpacing="0.08em"
                    textAnchor="middle"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {node.tag}
                  </text>

                  {/* Node Name (12px sans, 1-2 clean wrapped lines) */}
                  {node.labelLines.map((line, li) => (
                    <text
                      key={`${node.id}-line-${li}`}
                      x={cx}
                      y={nameStartY + li * 14}
                      fill="var(--color-fd-foreground, #0f172a)"
                      fontSize={12}
                      fontWeight={600}
                      textAnchor="middle"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {line}
                    </text>
                  ))}

                  {/* Technical sublabel (9px mono) */}
                  {node.displaySublabel ? (
                    <text
                      x={cx}
                      y={node.y + node.height - 10}
                      fill="var(--color-fd-muted-foreground, #64748b)"
                      fontSize={9}
                      textAnchor="middle"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {node.displaySublabel}
                    </text>
                  ) : null}
                </g>
              );
            })}

            {/* 5. Horizontal Bottom Legend Strip */}
            <g>
              <line
                x1={32}
                y1={layout.legendY - 12}
                x2={layout.viewBoxWidth - 32}
                y2={layout.legendY - 12}
                stroke="var(--color-fd-border, rgba(15, 23, 42, 0.14))"
                strokeWidth={0.9}
              />
              <text
                x={32}
                y={layout.legendY + 6}
                fill="var(--color-fd-muted-foreground, #64748b)"
                fontSize={8}
                fontWeight={600}
                letterSpacing="0.14em"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                LEGEND
              </text>

              {defaultLegend.map((item, idx) => {
                const lx = 120 + idx * 184;
                const ly = layout.legendY - 3;
                const vis = item.treatment
                  ? getTreatmentVisuals(item.treatment)
                  : null;
                return (
                  <g key={`${item.label}-${idx}`}>
                    {item.dashed ? (
                      <line
                        x1={lx}
                        y1={ly + 6}
                        x2={lx + 24}
                        y2={ly + 6}
                        stroke="var(--color-fd-muted-foreground, #64748b)"
                        strokeWidth={1.3}
                        strokeDasharray="4,3"
                      />
                    ) : vis ? (
                      <rect
                        x={lx}
                        y={ly}
                        width={16}
                        height={12}
                        rx={3}
                        fill={vis.fill}
                        stroke={vis.stroke}
                        strokeWidth={1}
                        strokeDasharray={vis.dash}
                      />
                    ) : null}
                    <text
                      x={lx + (item.dashed ? 32 : 24)}
                      y={ly + 9}
                      fill="var(--color-fd-muted-foreground, #64748b)"
                      fontSize={9}
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {item.label}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        {/* Active Step Explanation Box */}
        <div
          className="mt-4 rounded-md border border-fd-border bg-fd-muted/25 p-3.5"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-fd-primary">
              ជំហាន {currentStep + 1}/{safeSteps.length}: {step.title}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {step.badge ? (
                <span className="rounded bg-fd-muted px-2 py-0.5 font-mono text-[11px] font-medium text-fd-muted-foreground">
                  {step.badge}
                </span>
              ) : null}
              {step.formula ? (
                <code className="rounded bg-fd-background px-2 py-0.5 font-mono text-xs text-fd-foreground">
                  {step.formula}
                </code>
              ) : null}
            </div>
          </div>
          {stepText ? (
            <p className="mt-2 mb-0 text-sm leading-relaxed text-fd-foreground">
              {stepText}
            </p>
          ) : null}
        </div>
      </div>

      <StepControls
        currentStep={currentStep}
        totalSteps={safeSteps.length}
        onPrev={() => {
          setIsPlaying(false);
          setCurrentStep((prev) => Math.max(0, prev - 1));
        }}
        onNext={() => {
          setIsPlaying(false);
          setCurrentStep((prev) => Math.min(safeSteps.length - 1, prev + 1));
        }}
        onReset={() => {
          setIsPlaying(false);
          setCurrentStep(0);
        }}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        speed={speed}
        onSpeedChange={setSpeed}
        showPlayback={!prefersReducedMotion}
        reducedMotion={prefersReducedMotion}
        label={`${title} controls`}
      />
    </section>
  );
}
