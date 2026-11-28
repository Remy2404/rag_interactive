import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2 font-semibold tracking-tight">
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-fd-border bg-fd-secondary font-mono text-xs font-bold text-fd-foreground"
          >
            R
          </span>
          <span>RAG Academy v2</span>
        </span>
      ),
      url: "/",
    },
    links: [
      {
        text: "Curriculum (15 Modules)",
        url: "/docs",
        active: "nested-url",
      },
      {
        text: "Flagship Lesson",
        url: "/docs/06-embedding-engineering/embeddings-and-cosine-similarity",
      },
      {
        text: "Appendices",
        url: "/docs/appendices",
      },
    ],
  };
}
