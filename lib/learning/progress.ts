export interface LessonProgress {
  completed: boolean;
  quizScore?: number;
  quizTotal?: number;
  updatedAt: string;
}

const STORAGE_KEY = "rag-academy:progress:v1";
const PROGRESS_EVENT = "rag-academy-progress";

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
    const record = (parsed as Record<string, LessonProgress>)[lessonId];
    return record ?? null;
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
  return all[lessonId] ?? null;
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
  const existing = all[lessonId];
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
        ids.add(id);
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
  const existing = all[lessonId];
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
