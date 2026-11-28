import { baseOptions } from "@/lib/layout.shared";
import { CURRICULUM_MODULES, computeCourseProgress } from "@/lib/learning/curriculum";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { ArrowRight, BookOpen, Compass, Layers } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const summary = computeCourseProgress();

  return (
    <HomeLayout {...baseOptions()}>
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-10 px-6 py-12 sm:py-16">
        <section className="space-y-4 border-b border-fd-border pb-10">
          <div className="inline-flex items-center gap-2 rounded-md border border-fd-border bg-fd-muted/50 px-2.5 py-1 font-mono text-xs text-fd-muted-foreground">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {summary.totalModules} Modules · {summary.totalLessons} Core Lessons ·{" "}
              {summary.appendixLessons} Appendices · 15 Labs · 3 Portfolio Projects
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-fd-foreground sm:text-4xl">
            RAG Academy v2.0 — វិស្វកម្ម Full-Stack RAG កម្រិតផលិតកម្ម
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-fd-muted-foreground">
            កម្មវិធីសិក្សាវិស្វកម្ម RAG អនុវត្តផ្ទាល់ជាភាសាខ្មែរ-អង់គ្លេស៖ ពី FastAPI, PostgreSQL + pgvector,
            Docling, Sentence Transformers, LangChain/LangGraph និង Next.js + shadcn/ui រហូតដល់
            Observability, Docker Deployment និង Portfolio Projects ទាំង ៣។
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/docs/01-ai-llm-rag-fundamentals/how-llms-work"
              className="inline-flex items-center gap-2 rounded-md bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>ចាប់ផ្តើមពី Module 01: AI, LLM & RAG</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/docs/06-embedding-engineering/embeddings-and-cosine-similarity"
              className="inline-flex items-center gap-2 rounded-md border border-fd-border bg-fd-card px-4 py-2.5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
            >
              <span>មេរៀន Flagship៖ Embeddings & Cosine</span>
            </Link>

            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded-md border border-fd-border bg-fd-card px-4 py-2.5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>មើលកម្មវិធីសិក្សា ១៥ ម៉ូឌុល</span>
            </Link>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-fd-foreground">
              <Layers className="h-4 w-4 text-[var(--rag-accent)]" aria-hidden="true" />
              <h2>កម្មវិធីសិក្សាទាំង ១៥ ម៉ូឌុល (All 15 Engineering Modules)</h2>
            </div>
            <span className="font-mono text-xs text-fd-muted-foreground">
              {summary.implementedLessons}/{summary.totalLessons} Implemented · {summary.appendixLessons} Appendices
            </span>
          </div>

          <div className="divide-y divide-fd-border rounded-lg border border-fd-border bg-fd-card">
            {CURRICULUM_MODULES.map((mod) => {
              const implementedCount = mod.lessons.filter(
                (l) => l.status === "Implemented"
              ).length;
              return (
                <Link
                  key={mod.folder}
                  href={`/docs/${mod.folder}`}
                  className="flex flex-col justify-between gap-2 p-4 transition-colors hover:bg-fd-muted/40 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-fd-muted-foreground">
                      <span>Module {mod.number}</span>
                      <span>·</span>
                      <span>{mod.lessons.length} lessons</span>
                      {mod.labFolder ? (
                        <>
                          <span>·</span>
                          <span>{mod.labFolder}</span>
                        </>
                      ) : null}
                      <span>·</span>
                      <span
                        className={
                          implementedCount > 0
                            ? "font-semibold text-[var(--rag-accent)]"
                            : "text-fd-muted-foreground"
                        }
                      >
                        {implementedCount}/{mod.lessons.length} Implemented
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-fd-foreground">
                      {mod.title}
                    </div>
                    <p className="m-0 text-xs text-fd-muted-foreground">
                      {mod.khmerTitle}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-fd-muted-foreground"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </HomeLayout>
  );
}
