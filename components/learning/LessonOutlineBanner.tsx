import { ArrowRight, Circle, Clock } from "lucide-react";
import Link from "next/link";

interface LessonOutlineBannerProps {
  moduleLabel: string;
  status?: "Planned" | "In Progress" | "Implemented";
  estimatedMinutes: number;
  prerequisites: readonly string[];
}

export function LessonOutlineBanner({
  moduleLabel,
  status = "Planned",
  estimatedMinutes,
  prerequisites,
}: LessonOutlineBannerProps) {
  return (
    <div className="my-4 rounded-lg border border-fd-border bg-fd-muted/30 p-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono font-medium text-fd-foreground">{moduleLabel}</span>
          <span className="inline-flex items-center gap-1 rounded-md border border-fd-border bg-fd-background px-2 py-0.5 font-mono text-[11px] text-fd-muted-foreground">
            <Circle className="h-3 w-3" aria-hidden="true" />
            <span>Status: {status}</span>
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-fd-muted-foreground">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>~{estimatedMinutes} min</span>
        </span>
      </div>

      <div className="mt-2 text-fd-muted-foreground">
        <strong className="text-fd-foreground">តម្រូវការមុន (Prerequisites):</strong>{" "}
        {prerequisites.join(" · ")}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-fd-border pt-2.5 text-fd-muted-foreground">
        <span>
          មេរៀននេះស្ថិតក្នុងស្ថានភាព <strong>{status}</strong> (គ្រោងមេរៀន និងគោលគំនិតស្នូល)។
        </span>
        <Link
          href="/docs/06-embedding-engineering/embeddings-and-cosine-similarity"
          className="inline-flex items-center gap-1 font-medium text-[var(--rag-accent)] no-underline hover:underline"
        >
          <span>សិក្សាមេរៀន Flagship ពេញលេញ</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
