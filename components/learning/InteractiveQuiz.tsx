"use client";

import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { saveQuizScore } from "@/lib/learning/progress";

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: readonly string[];
  correctIndex: number;
  explanation: string;
}

interface InteractiveQuizProps {
  lessonId: string;
  title?: string;
  questions: readonly QuizQuestion[];
}

export function InteractiveQuiz({
  lessonId,
  title = "សំណួរវាយតម្លៃការយល់ដឹង (Knowledge Check)",
  questions,
}: InteractiveQuizProps) {
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(selected).length;
  const allAnswered = questions.length > 0 && answeredCount === questions.length;

  const score = questions.reduce((acc, q) => {
    return acc + (selected[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  useEffect(() => {
    if (submitted && questions.length > 0) {
      saveQuizScore(lessonId, score, questions.length);
    }
  }, [lessonId, questions.length, score, submitted]);

  const handleReset = () => {
    setSelected({});
    setSubmitted(false);
  };

  if (questions.length === 0) return null;

  return (
    <section
      aria-label={title}
      className="my-6 overflow-hidden rounded-lg border border-fd-border bg-fd-card"
    >
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-fd-border px-4 py-3">
        <h3 className="m-0 text-base font-semibold text-fd-foreground">{title}</h3>
        <span className="font-mono text-xs text-fd-muted-foreground">
          {submitted
            ? `ពិន្ទុ: ${score} / ${questions.length}`
            : `បានឆ្លើយ ${answeredCount} / ${questions.length}`}
        </span>
      </header>

      <div className="space-y-5 p-4">
        {questions.map((q, qIdx) => {
          const chosen = selected[q.id];
          const isCorrect = chosen === q.correctIndex;

          return (
            <fieldset key={q.id} className="m-0 space-y-2 border-0 p-0">
              <legend className="text-sm font-medium text-fd-foreground">
                {qIdx + 1}. {q.prompt}
              </legend>

              <div className="space-y-1.5">
                {q.options.map((opt, optIdx) => {
                  const isChecked = chosen === optIdx;
                  const showRight = submitted && optIdx === q.correctIndex;
                  const showWrong = submitted && isChecked && !isCorrect;

                  return (
                    <label
                      key={opt}
                      className={`flex cursor-pointer items-start gap-2.5 rounded-md border px-3 py-2 text-xs transition-colors ${
                        showRight
                          ? "border-[var(--rag-match)] bg-[var(--rag-match-soft)] text-fd-foreground"
                          : showWrong
                            ? "border-[var(--rag-warn)] bg-[var(--rag-warn-soft)] text-fd-foreground"
                            : isChecked
                              ? "border-[var(--rag-accent)] bg-[var(--rag-accent-soft)] text-fd-foreground"
                              : "border-fd-border bg-fd-background text-fd-foreground/90 hover:bg-fd-muted/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`${lessonId}-${q.id}`}
                        checked={isChecked}
                        disabled={submitted}
                        onChange={() =>
                          setSelected((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className="mt-0.5"
                      />
                      <span className="flex-1 leading-relaxed">{opt}</span>
                    </label>
                  );
                })}
              </div>

              {submitted ? (
                <div
                  className="flex items-start gap-2 rounded-md border border-fd-border bg-fd-muted/30 p-2.5 text-xs"
                  role="status"
                >
                  {isCorrect ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--rag-match)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--rag-warn)]"
                      aria-hidden="true"
                    />
                  )}
                  <p className="m-0 text-fd-foreground/90">{q.explanation}</p>
                </div>
              ) : null}
            </fieldset>
          );
        })}

        <div className="flex flex-wrap items-center gap-2 border-t border-fd-border pt-3">
          {!submitted ? (
            <button
              type="button"
              disabled={!allAnswered}
              onClick={() => setSubmitted(true)}
              className="rounded-md bg-fd-primary px-4 py-2 text-xs font-medium text-fd-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ពិនិត្យចម្លើយ (Check Answers)
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-md border border-fd-border bg-fd-background px-3 py-2 text-xs font-medium text-fd-foreground hover:bg-fd-accent"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ធ្វើម្តងទៀត (Retry)</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
