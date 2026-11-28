"use client";

import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { SimulationBadge, type DataOrigin } from "./SimulationBadge";
import { StepControls, type PlaybackSpeed } from "./StepControls";

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  role?: "query" | "process" | "data" | "output";
}

export interface DiagramEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
}

export interface DiagramStep {
  id: string;
  title: string;
  explanation: string;
  activeNodeIds: readonly string[];
  activeEdgeIds: readonly string[];
  formula?: string;
}

interface StepDiagramProps {
  title: string;
  objective: string;
  nodes: readonly DiagramNode[];
  edges: readonly DiagramEdge[];
  steps: readonly DiagramStep[];
  origin?: DataOrigin;
}

const NODE_WIDTH = 148;
const NODE_HEIGHT = 60;

function roleColor(role?: DiagramNode["role"]): string {
  switch (role) {
    case "query":
      return "var(--rag-query)";
    case "data":
      return "var(--rag-doc)";
    case "output":
      return "var(--rag-match)";
    default:
      return "var(--rag-accent)";
  }
}

export function StepDiagram({
  title,
  objective,
  nodes,
  edges,
  steps,
  origin = "simulated-toy",
}: StepDiagramProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);

  const activeStep = steps[Math.min(stepIndex, Math.max(0, steps.length - 1))];
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const handleNext = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
  }, [steps.length]);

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
      if (!prev && stepIndex >= steps.length - 1) setStepIndex(0);
      return !prev;
    });
  }, [stepIndex, steps.length]);

  useEffect(() => {
    if (!isPlaying || steps.length <= 1) return;
    const delay = Math.max(800, Math.round(2600 / speed));
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, delay);
    return () => window.clearInterval(timer);
  }, [isPlaying, speed, steps.length]);

  if (!activeStep) return null;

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
        <SimulationBadge origin={origin} />
      </header>

      <div className="p-4">
        <div className="overflow-x-auto rounded-md border border-fd-border bg-fd-background p-2">
          <svg
            viewBox="0 0 760 220"
            className="h-auto w-full min-w-[560px]"
            role="img"
            aria-label={`${title} — ${activeStep.title}`}
          >
            <defs>
              <marker
                id="rag-arrow-muted"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" className="text-fd-muted-foreground" />
              </marker>
              <marker
                id="rag-arrow-active"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--rag-accent)" />
              </marker>
            </defs>

            {edges.map((edge) => {
              const fromNode = nodeMap.get(edge.from);
              const toNode = nodeMap.get(edge.to);
              if (!fromNode || !toNode) return null;
              const isEdgeActive = activeStep.activeEdgeIds.includes(edge.id);
              const x1 = fromNode.x + NODE_WIDTH;
              const y1 = fromNode.y + NODE_HEIGHT / 2;
              const x2 = toNode.x - 4;
              const y2 = toNode.y + NODE_HEIGHT / 2;
              const midX = (x1 + x2) / 2;
              const midY = (y1 + y2) / 2 - 10;

              return (
                <g key={edge.id}>
                  <motion.line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isEdgeActive ? "var(--rag-accent)" : "var(--rag-border)"}
                    strokeWidth={isEdgeActive ? 2.5 : 1.5}
                    strokeDasharray={isEdgeActive ? undefined : "4 3"}
                    markerEnd={isEdgeActive ? "url(#rag-arrow-active)" : "url(#rag-arrow-muted)"}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: isEdgeActive ? 1 : 0.45 }
                    }
                    transition={{ duration: 0.2 }}
                  />
                  {edge.label ? (
                    <text
                      x={midX}
                      y={midY}
                      textAnchor="middle"
                      className="fill-fd-muted-foreground font-mono text-[10px]"
                    >
                      {edge.label}
                    </text>
                  ) : null}
                </g>
              );
            })}

            {nodes.map((node) => {
              const isActive = activeStep.activeNodeIds.includes(node.id);
              const accent = roleColor(node.role);

              return (
                <g
                  key={node.id}
                  onClick={() => {
                    const targetIdx = steps.findIndex((s) =>
                      s.activeNodeIds.includes(node.id)
                    );
                    if (targetIdx >= 0) {
                      setIsPlaying(false);
                      setStepIndex(targetIdx);
                    }
                  }}
                  className="cursor-pointer"
                >
                  <motion.rect
                    x={node.x}
                    y={node.y}
                    width={NODE_WIDTH}
                    height={NODE_HEIGHT}
                    rx={8}
                    fill="var(--color-fd-card)"
                    stroke={isActive ? accent : "var(--rag-border)"}
                    strokeWidth={isActive ? 2.2 : 1.2}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: isActive ? 1 : 0.58 }
                    }
                    transition={{ duration: 0.2 }}
                  />
                  <rect
                    x={node.x}
                    y={node.y}
                    width={5}
                    height={NODE_HEIGHT}
                    rx={2}
                    fill={accent}
                    opacity={isActive ? 1 : 0.35}
                  />
                  <text
                    x={node.x + 14}
                    y={node.y + 25}
                    className="fill-fd-foreground text-[12px] font-semibold"
                  >
                    {node.label}
                  </text>
                  {node.sublabel ? (
                    <text
                      x={node.x + 14}
                      y={node.y + 43}
                      className="fill-fd-muted-foreground font-mono text-[10px]"
                    >
                      {node.sublabel}
                    </text>
                  ) : null}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-3 rounded-md border border-fd-border bg-fd-background p-3">
          <div className="text-sm font-semibold text-fd-foreground">
            {stepIndex + 1}. {activeStep.title}
          </div>
          <p className="mt-1 mb-0 text-sm text-fd-foreground/90">
            {activeStep.explanation}
          </p>
          {activeStep.formula ? (
            <div className="mt-2 font-mono text-xs text-[var(--rag-accent)]">
              {activeStep.formula}
            </div>
          ) : null}
        </div>
      </div>

      <StepControls
        currentStep={stepIndex}
        totalSteps={steps.length}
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
