import { allTopics, steps } from "@/data/roadmap";
import type { Step } from "@/types";
import type { Progress } from "./progress";

export function stepStats(step: Step, progress: Progress) {
  const total = step.topics.length;
  const done = step.topics.filter((t) => progress.topics[t.id] === "completed").length;
  const active = step.topics.filter((t) => progress.topics[t.id] === "in-progress").length;
  const percent = Math.round((done / total) * 100);
  const label = done === total ? "Completed" : done + active > 0 ? "In progress" : "Not started";
  return { total, done, active, percent, label };
}

export function overallStats(progress: Progress) {
  const total = allTopics.length;
  const done = allTopics.filter((t) => progress.topics[t.id] === "completed").length;
  const active = allTopics.filter((t) => progress.topics[t.id] === "in-progress").length;
  const next = allTopics.find((t) => progress.topics[t.id] === "in-progress") ?? allTopics.find((t) => progress.topics[t.id] !== "completed");
  const current = next ? steps[next.step - 1] : steps[steps.length - 1];
  return { total, done, active, remaining: total - done, percent: Math.round((done / total) * 100), next, current };
}
