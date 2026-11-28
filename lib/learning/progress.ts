import { LEGACY_DOCS_REDIRECTS } from "./redirects";

export interface LessonProgress {
  completed: boolean;
  quizScore?: number;
  quizTotal?: number;
  updatedAt: string;
}

const STORAGE_KEY = "rag-academy:progress:v1";
const PROGRESS_EVENT = "rag-academy-progress";

function buildLegacyAliasMap(): Record<string, string> {
  const aliases: Record<string, string> = {};
  for (const [legacyKey, targetUrl] of Object.entries(LEGACY_DOCS_REDIRECTS)) {
    const newId = targetUrl.replace(/^\/docs\/?/, "").replace(/\/$/, "");
    aliases[legacyKey] = newId;
  }
  return aliases;
}

const LEGACY_ID_TO_NEW_ID = buildLegacyAliasMap();

export function normalizeLessonId(lessonId: string): string {
  return LEGACY_ID_TO_NEW_ID[lessonId] ?? lessonId;
}

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function getProgressRawSnapshot(): string {
  if (!isBrowser()) return "";
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function getProgressServerSnapshot(): string {
  return "";
}

export function subscribeProgress(onStoreChange: () => void): () => void {
  if (!isBrowser()) return () => {};
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener(PROGRESS_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(PROGRESS_EVENT, handler);
  };
}

export function parseProgressRecord(
  raw: string,
  lessonId: string
): LessonProgress | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    const map = parsed as Record<string, LessonProgress>;
    if (map[lessonId]) return map[lessonId];

    // Fall back to any legacy ID that migrated to this lessonId
    for (const [legacyId, targetId] of Object.entries(LEGACY_ID_TO_NEW_ID)) {
      if (targetId === lessonId && map[legacyId]) {
        return map[legacyId];
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function readAllProgress(): Record<string, LessonProgress> {
  const raw = getProgressRawSnapshot();
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    return parsed as Record<string, LessonProgress>;
  } catch {
    return {};
  }
}

export function readLessonProgress(lessonId: string): LessonProgress | null {
  const all = readAllProgress();
  if (all[lessonId]) return all[lessonId];
  for (const [legacyId, targetId] of Object.entries(LEGACY_ID_TO_NEW_ID)) {
    if (targetId === lessonId && all[legacyId]) {
      return all[legacyId];
    }
  }
  return null;
}

function writeAllProgress(data: Record<string, LessonProgress>): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  } catch {
    // Ignore quota or private-browsing storage errors
  }
}

export function setLessonCompleted(lessonId: string, completed: boolean): LessonProgress {
  const all = readAllProgress();
  const existing = readLessonProgress(lessonId);
  const updated: LessonProgress = {
    completed,
    quizScore: existing?.quizScore,
    quizTotal: existing?.quizTotal,
    updatedAt: new Date().toISOString(),
  };
  all[lessonId] = updated;
  writeAllProgress(all);
  return updated;
}

export function getCompletedLessonIds(raw: string): Set<string> {
  if (!raw) return new Set();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return new Set();
    }
    const ids = new Set<string>();
    for (const [id, entry] of Object.entries(parsed as Record<string, LessonProgress>)) {
      if (entry?.completed) {
        ids.add(normalizeLessonId(id));
      }
    }
    return ids;
  } catch {
    return new Set();
  }
}

export function saveQuizScore(
  lessonId: string,
  score: number,
  total: number
): LessonProgress {
  const all = readAllProgress();
  const existing = readLessonProgress(lessonId);
  const updated: LessonProgress = {
    completed: existing?.completed ?? score === total,
    quizScore: score,
    quizTotal: total,
    updatedAt: new Date().toISOString(),
  };
  all[lessonId] = updated;
  writeAllProgress(all);
  return updated;
}
