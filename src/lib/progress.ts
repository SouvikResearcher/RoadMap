import type { Status } from "@/types";

export interface Activity {
  id: string;
  status: Status;
  at: number;
}

export interface Progress {
  topics: Record<string, Exclude<Status, "not-started">>;
  tasks: Record<string, true>;
  activity: Activity[];
}

const KEY = "ai-roadmap-progress-v1";
const empty: Progress = { topics: {}, tasks: {}, activity: [] };
const listeners = new Set<() => void>();
let cache: Progress | null = null;
let failed = false;

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

function read(): Progress {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!isRecord(data)) return empty;
    return {
      topics: isRecord(data.topics) ? (data.topics as Progress["topics"]) : {},
      tasks: isRecord(data.tasks) ? (data.tasks as Progress["tasks"]) : {},
      activity: Array.isArray(data.activity) ? (data.activity as Activity[]) : [],
    };
  } catch {
    return empty;
  }
}

function write(next: Progress) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
    failed = false;
  } catch {
    failed = true;
  }
  listeners.forEach((listener) => listener());
}

export const store = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    const sync = (event: StorageEvent) => {
      if (event.key === KEY || event.key === null) {
        cache = null;
        listener();
      }
    };
    window.addEventListener("storage", sync);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", sync);
    };
  },
  get: () => (cache ??= read()),
  server: () => empty,
  saveFailed: () => failed,
  setStatus(id: string, status: Status) {
    const current = store.get();
    if ((current.topics[id] ?? "not-started") === status) return;
    const topics = { ...current.topics };
    if (status === "not-started") delete topics[id];
    else topics[id] = status;
    write({ ...current, topics, activity: [{ id, status, at: Date.now() }, ...current.activity].slice(0, 200) });
  },
  toggleTask(id: string) {
    const current = store.get();
    const tasks = { ...current.tasks };
    if (tasks[id]) delete tasks[id];
    else tasks[id] = true;
    write({ ...current, tasks });
  },
  reset: () => write(empty),
};
