"use client";

import {
  findLessonByUrl,
  resolveLessonStatus,
  type LessonStatus,
} from "@/lib/learning/curriculum";
import {
  getCompletedLessonIds,
  getProgressRawSnapshot,
  getProgressServerSnapshot,
  subscribeProgress,
} from "@/lib/learning/progress";
import type * as PageTree from "fumadocs-core/page-tree";
import { usePathname } from "fumadocs-core/framework";
import {
  SidebarItem,
  useFolderDepth,
} from "fumadocs-ui/components/sidebar/base";
import { CheckCircle2, Circle, CircleDot, Clock } from "lucide-react";
import { useSyncExternalStore } from "react";

function StatusIcon({ status }: { status: LessonStatus }) {
  switch (status) {
    case "Completed":
      return (
        <CheckCircle2
          className="size-3.5 shrink-0 text-[var(--rag-match)]"
          aria-label="Completed"
        />
      );
    case "Implemented":
      return (
        <CircleDot
          className="size-3.5 shrink-0 text-[var(--rag-accent)]"
          aria-label="Implemented"
        />
      );
    case "In Progress":
      return (
        <Clock
          className="size-3.5 shrink-0 text-[var(--rag-doc)]"
          aria-label="In Progress"
        />
      );
    default:
      return (
        <Circle
          className="size-3 shrink-0 text-fd-muted-foreground/45"
          aria-label="Planned"
        />
      );
  }
}

export function CurriculumSidebarItem({ item }: { item: PageTree.Item }) {
  const pathname = usePathname();
  const depth = useFolderDepth();
  const rawProgress = useSyncExternalStore(
    subscribeProgress,
    getProgressRawSnapshot,
    getProgressServerSnapshot
  );

  const normalizedPath = pathname.replace(/\/$/, "") || "/";
  const normalizedUrl = item.url.replace(/\/$/, "") || "/";
  const active = normalizedPath === normalizedUrl;

  const lesson = findLessonByUrl(item.url);
  const completedIds = getCompletedLessonIds(rawProgress);
  const status = lesson ? resolveLessonStatus(lesson, completedIds) : null;

  return (
    <SidebarItem
      href={item.url}
      external={item.external}
      active={active}
      icon={item.icon}
      style={{
        paddingInlineStart: `calc(${2 + 3 * depth} * var(--spacing))`,
      }}
      className="relative flex flex-row items-center justify-between gap-2 rounded-lg p-2 text-start text-xs text-fd-muted-foreground transition-colors hover:bg-fd-accent/50 hover:text-fd-accent-foreground/80 data-[active=true]:bg-fd-primary/10 data-[active=true]:font-medium data-[active=true]:text-fd-primary data-[active=true]:before:absolute data-[active=true]:before:inset-y-2 data-[active=true]:before:inset-s-2.5 data-[active=true]:before:w-px data-[active=true]:before:bg-fd-primary"
    >
      <span className="min-w-0 flex-1 truncate">{item.name}</span>
      {status ? (
        <span className="ms-1 inline-flex shrink-0 items-center" title={status}>
          <StatusIcon status={status} />
        </span>
      ) : null}
    </SidebarItem>
  );
}
