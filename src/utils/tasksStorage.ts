import type { Task } from "../types/Task";

const STORAGE_KEY = "tasks";

export const getStoredTasks = (): Task[] | null => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Array<Task & { createdAt: string; status: number }>;
    return parsed.map((t) => ({
      ...t,
      createdAt: new Date(t.createdAt),
      status: t.status as 0 | 1 | 2,
    }));
  } catch {
    console.error("Failed to parse stored tasks");
    return null;
  }
};

export const setStoredTasks = (tasks: Task[]) => {
  const toStore = tasks.map((t) => ({ ...t, createdAt: t.createdAt.toISOString() }));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
};
