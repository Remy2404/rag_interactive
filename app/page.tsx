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
              {summary.totalModules} Modules · {summary.totalLessons} Lessons · Zero to Advanced
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-fd-foreground sm:text-4xl">
            RAG Academy — រៀនវិស្វកម្ម RAG តាមបែបអន្តរកម្ម
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-fd-muted-foreground">
            សៀវភៅសិក្សាអន្តរកម្មសម្រាប់វិស្វករ AI ដែលពន្យល់គោលគំនិតជាភាសាខ្មែរច្បាស់លាស់
            ភ្ជាប់ជាមួយពាក្យបច្ចេកទេសអង់គ្លេស រូបមន្តគណិតវិទ្យា (KaTeX + Mafs)
            គំនូសតាងចលនា និងកូដ Python អាចដំណើរការបាន។
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/docs/02-mathematics/embeddings-and-cosine-similarity"
              className="inline-flex items-center gap-2 rounded-md bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>ចាប់ផ្តើមមេរៀន Flagship៖ Embeddings & Cosine Similarity</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded-md border border-fd-border bg-fd-card px-4 py-2.5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>មើលកម្មវិធីសិក្សា ១២ ម៉ូឌុល (Curriculum)</span>
            </Link>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-fd-foreground">
              <Layers className="h-4 w-4 text-[var(--rag-accent)]" aria-hidden="true" />
              <h2>កម្មវិធីសិក្សាទាំង ១២ ម៉ូឌុល (All 12 Modules)</h2>
            </div>
            <span className="font-mono text-xs text-fd-muted-foreground">
              {summary.implementedLessons} Implemented · {summary.plannedLessons} Planned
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
                      <span>·</span>
                      <span
                        className={
                          implementedCount > 0
                            ? "font-semibold text-[var(--rag-accent)]"
                            : "text-fd-muted-foreground"
                        }
                      >
                        {implementedCount > 0
                          ? `${implementedCount} Implemented`
                          : "Planned"}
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
