"use client";

import {
  APPENDIX_MODULES,
  CURRICULUM_MODULES,
  computeCourseProgress,
  resolveLessonStatus,
  type CurriculumModule,
  type LessonStatus,
} from "@/lib/learning/curriculum";
import {
  getCompletedLessonIds,
  getProgressRawSnapshot,
  getProgressServerSnapshot,
  subscribeProgress,
} from "@/lib/learning/progress";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  CircleDot,
  Clock,
  FlaskConical,
} from "lucide-react";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

const STATUS_BADGE_STYLES: Record<LessonStatus, string> = {
  Completed:
    "border-[var(--rag-match)]/40 bg-[var(--rag-match-soft)] text-[var(--rag-match)]",
  Implemented:
    "border-[var(--rag-accent)]/40 bg-[var(--rag-accent-soft)] text-[var(--rag-accent)]",
  "In Progress":
    "border-[var(--rag-doc)]/40 bg-[var(--rag-doc-soft)] text-[var(--rag-doc)]",
  Planned: "border-fd-border bg-fd-muted/50 text-fd-muted-foreground",
};

function StatusDot({ status }: { status: LessonStatus }) {
  switch (status) {
    case "Completed":
      return <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "Implemented":
      return <CircleDot className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "In Progress":
      return <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    default:
      return <Circle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
}

function ModuleCard({
  mod,
  filter,
  completedIds,
}: {
  mod: CurriculumModule;
  filter: "all" | "implemented" | "appendices";
  completedIds: ReadonlySet<string>;
}) {
  const visibleLessons = mod.lessons.filter((lesson) => {
    if (filter === "implemented") return lesson.status === "Implemented";
    return true;
  });

  if (visibleLessons.length === 0) return null;

  const modImplementedCount = mod.lessons.filter(
    (l) => l.status === "Implemented"
  ).length;

  return (
    <section
      key={mod.folder}
      aria-label={`Module ${mod.number}: ${mod.title}`}
      className="overflow-hidden rounded-lg border border-fd-border bg-fd-card"
    >
      <header className="border-b border-fd-border px-4 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded border border-fd-border bg-fd-muted px-2 py-0.5 font-mono text-xs font-semibold text-fd-foreground">
              {mod.isAppendix ? "Appendix" : `Module ${mod.number}`}
            </span>
            <h3 className="m-0 text-base font-semibold text-fd-foreground">
              <Link
                href={`/docs/${mod.folder}`}
                className="no-underline hover:underline"
              >
                {mod.title}
              </Link>
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-fd-muted-foreground">
            {mod.labFolder ? (
              <span className="inline-flex items-center gap-1 rounded border border-fd-border bg-fd-background px-2 py-0.5 text-[11px]">
                <FlaskConical className="h-3 w-3 text-[var(--rag-query)]" aria-hidden="true" />
                {mod.labFolder}
              </span>
            ) : null}
            <span>~{mod.estimatedHours}h</span>
            <span>·</span>
            <span>
              {modImplementedCount}/{mod.lessons.length} implemented
            </span>
          </div>
        </div>

        <p className="mt-1.5 mb-0 text-xs font-medium text-fd-foreground/80">
          {mod.khmerTitle}
        </p>
        <p className="mt-1 mb-0 text-xs leading-relaxed text-fd-muted-foreground">
          {mod.description}
        </p>

        <div className="mt-3 grid gap-3 border-t border-fd-border/70 pt-3 text-xs sm:grid-cols-2">
          <div>
            <div className="mb-1 font-semibold text-fd-foreground">
              គោលបំណង (Learning Objectives)
            </div>
            <ul className="m-0 list-disc space-y-0.5 ps-4 text-fd-muted-foreground">
              {mod.objectives.map((obj) => (
                <li key={obj}>{obj}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-1 font-semibold text-fd-foreground">
              តម្រូវការមុន (Prerequisites)
            </div>
            <ul className="m-0 list-disc space-y-0.5 ps-4 text-fd-muted-foreground">
              {mod.prerequisites.map((pre) => (
                <li key={pre}>{pre}</li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <div className="divide-y divide-fd-border">
        {visibleLessons.map((lesson, idx) => {
          const effectiveStatus = resolveLessonStatus(lesson, completedIds);
          return (
            <Link
              key={lesson.id}
              href={`/docs/${lesson.slug}`}
              className="flex flex-col justify-between gap-2 px-4 py-3 no-underline transition-colors hover:bg-fd-muted/40 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-fd-muted-foreground">
                    {mod.number}.{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-fd-foreground">
                    {lesson.title}
                  </span>
                </div>
                <div className="text-xs text-fd-muted-foreground">
                  {lesson.khmerTitle} · Prereq: {lesson.prerequisites.join(", ")}
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <span className="font-mono text-xs text-fd-muted-foreground">
                  {lesson.estimatedMinutes} min
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${STATUS_BADGE_STYLES[effectiveStatus]}`}
                >
                  <StatusDot status={effectiveStatus} />
                  <span>{effectiveStatus}</span>
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-fd-muted-foreground"
                  aria-hidden="true"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function CurriculumRoadmap() {
  const [filter, setFilter] = useState<"all" | "implemented" | "appendices">("all");
  const rawProgress = useSyncExternalStore(
    subscribeProgress,
    getProgressRawSnapshot,
    getProgressServerSnapshot
  );

  const completedIds = getCompletedLessonIds(rawProgress);
  const summary = computeCourseProgress(completedIds);

  const modulesToShow =
    filter === "appendices"
      ? APPENDIX_MODULES
      : [...CURRICULUM_MODULES, ...APPENDIX_MODULES];

  return (
    <div className="my-6 space-y-6">
      {/* Course progress summary */}
      <section
        aria-label="Course progress overview"
        className="rounded-lg border border-fd-border bg-fd-card p-4"
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          <div className="rounded-md border border-fd-border bg-fd-background p-3">
            <div className="font-mono text-[11px] text-fd-muted-foreground">Core Modules</div>
            <div className="mt-1 font-mono text-xl font-bold text-fd-foreground">
              {summary.totalModules}
            </div>
          </div>
          <div className="rounded-md border border-fd-border bg-fd-background p-3">
            <div className="font-mono text-[11px] text-fd-muted-foreground">Core Lessons</div>
            <div className="mt-1 font-mono text-xl font-bold text-fd-foreground">
              {summary.totalLessons}
            </div>
          </div>
          <div className="rounded-md border border-fd-border bg-fd-background p-3">
            <div className="font-mono text-[11px] text-[var(--rag-accent)]">Implemented</div>
            <div className="mt-1 font-mono text-xl font-bold text-[var(--rag-accent)]">
              {summary.implementedLessons}
            </div>
          </div>
          <div className="rounded-md border border-fd-border bg-fd-background p-3">
            <div className="font-mono text-[11px] text-fd-muted-foreground">Appendices</div>
            <div className="mt-1 font-mono text-xl font-bold text-fd-foreground">
              {summary.appendixLessons}
            </div>
          </div>
          <div className="col-span-2 rounded-md border border-fd-border bg-fd-background p-3 sm:col-span-1">
            <div className="font-mono text-[11px] text-[var(--rag-match)]">Completed</div>
            <div className="mt-1 font-mono text-xl font-bold text-[var(--rag-match)]">
              {summary.userCompletedLessons} / {summary.implementedLessons}
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-fd-border pt-3 text-xs">
          <span className="font-mono text-fd-muted-foreground">
            Core Curriculum: ~{summary.totalEstimatedHours} hours · 15 Runnable Labs · 3 Portfolio Projects
          </span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter lessons">
            {(
              [
                { id: "all", label: `All Modules (${summary.totalModules} + Appendices)` },
                { id: "implemented", label: "Implemented Only" },
                { id: "appendices", label: "Appendices & Specializations" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  filter === opt.id
                    ? "bg-fd-primary text-fd-primary-foreground"
                    : "border border-fd-border bg-fd-background text-fd-muted-foreground hover:text-fd-foreground"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <div className="space-y-4">
        {modulesToShow.map((mod) => (
          <ModuleCard
            key={mod.folder}
            mod={mod}
            filter={filter}
            completedIds={completedIds}
          />
        ))}
      </div>
    </div>
  );
}
