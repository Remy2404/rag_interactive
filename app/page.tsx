import { baseOptions } from "@/lib/layout.shared";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { ArrowRight, BookOpen, Compass, Layers } from "lucide-react";
import Link from "next/link";

const MODULES = [
  {
    code: "Module 01",
    title: "Foundations of Semantic Retrieval",
    khmer: "មូលដ្ឋានគ្រឹះ Embeddings, Cosine Similarity និង Vector Geometry",
    status: "Flagship Live",
    href: "/docs/foundations/embeddings-and-cosine-similarity",
  },
  {
    code: "Module 02",
    title: "Tokenization, Chunking & Indexing",
    khmer: "ការបំបែក Token, ការកាត់ Chunk និងការរចនា Vector Index",
    status: "Planned",
    href: "/docs",
  },
  {
    code: "Module 03",
    title: "Production Retrieval, Hybrid & Reranking",
    khmer: "Hybrid Search (BM25 + Dense), Reranking និង RAG Evaluation",
    status: "Planned",
    href: "/docs",
  },
];

export default function HomePage() {
  return (
    <HomeLayout {...baseOptions()}>
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-10 px-6 py-12 sm:py-16">
        <section className="space-y-4 border-b border-fd-border pb-10">
          <div className="inline-flex items-center gap-2 rounded-md border border-fd-border bg-fd-muted/50 px-2.5 py-1 font-mono text-xs text-fd-muted-foreground">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive RAG Engineering Textbook · Zero to Advanced</span>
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
              href="/docs/foundations/embeddings-and-cosine-similarity"
              className="inline-flex items-center gap-2 rounded-md bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>ចាប់ផ្តើមមេរៀនដំបូង៖ Embeddings & Cosine Similarity</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded-md border border-fd-border bg-fd-card px-4 py-2.5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>មើលកម្មវិធីសិក្សាទាំងមូល (Curriculum)</span>
            </Link>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-fd-foreground">
            <Layers className="h-4 w-4 text-[var(--rag-accent)]" aria-hidden="true" />
            <h2>រចនាសម្ព័ន្ធមេរៀន (Learning Progression)</h2>
          </div>

          <div className="divide-y divide-fd-border rounded-lg border border-fd-border bg-fd-card">
            {MODULES.map((mod) => (
              <Link
                key={mod.code}
                href={mod.href}
                className="flex flex-col justify-between gap-2 p-4 transition-colors hover:bg-fd-muted/40 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-mono text-xs text-fd-muted-foreground">
                    <span>{mod.code}</span>
                    <span>·</span>
                    <span
                      className={
                        mod.status === "Flagship Live"
                          ? "font-semibold text-[var(--rag-match)]"
                          : "text-fd-muted-foreground"
                      }
                    >
                      {mod.status}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-fd-foreground">
                    {mod.title}
                  </div>
                  <p className="m-0 text-xs text-fd-muted-foreground">{mod.khmer}</p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-fd-muted-foreground"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      </main>
    </HomeLayout>
  );
}
