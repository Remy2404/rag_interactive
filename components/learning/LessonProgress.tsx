"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { useSyncExternalStore } from "react";
import {
  getProgressRawSnapshot,
  getProgressServerSnapshot,
  parseProgressRecord,
  setLessonCompleted,
  subscribeProgress,
} from "@/lib/learning/progress";

interface LessonProgressProps {
  lessonId: string;
  lessonTitle: string;
}

export function LessonProgress({ lessonId, lessonTitle }: LessonProgressProps) {
  const rawSnapshot = useSyncExternalStore(
    subscribeProgress,
    getProgressRawSnapshot,
    getProgressServerSnapshot
  );

  const progress = parseProgressRecord(rawSnapshot, lessonId);
  const completed = Boolean(progress?.completed);

  const toggle = () => {
    setLessonCompleted(lessonId, !completed);
  };

  return (
    <div className="my-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-fd-border bg-fd-muted/30 px-4 py-2.5 text-xs">
      <div className="flex items-center gap-2 text-fd-muted-foreground">
        <span className="font-medium text-fd-foreground">{lessonTitle}</span>
        {progress?.quizTotal ? (
          <span className="font-mono">
            · Quiz: {progress.quizScore ?? 0}/{progress.quizTotal}
          </span>
        ) : null}
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-pressed={completed}
        className={`inline-flex min-h-8 items-center gap-1.5 rounded-md border px-3 py-1 font-medium transition-colors ${
          completed
            ? "border-[var(--rag-match)]/40 bg-[var(--rag-match-soft)] text-[var(--rag-match)]"
            : "border-fd-border bg-fd-background text-fd-foreground hover:bg-fd-accent"
        }`}
      >
        {completed ? (
          <>
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>បានសិក្សារួចរាល់</span>
          </>
        ) : (
          <>
            <Circle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>សម្គាល់ថាបានរៀនចប់</span>
          </>
        )}
      </button>
    </div>
  );
}
