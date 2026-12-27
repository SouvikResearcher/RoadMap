"use client";

import Link from "next/link";
import { useRef, useSyncExternalStore } from "react";
import { allTopics, steps } from "@/data/roadmap";
import { useProgress, useSaveFailed } from "@/hooks/use-progress";
import { store } from "@/lib/progress";
import { overallStats, stepStats } from "@/lib/stats";
import { Bar } from "@/components/ui/bar";
import { ContinueButton } from "./continue-button";

const labels = { "completed": "Completed", "in-progress": "Started", "not-started": "Reset" };
const dayKey = (time: number) => new Date(time).toDateString();
const noop = () => () => {};

export function Dashboard() {
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const progress = useProgress();
  const failed = useSaveFailed();
  const dialog = useRef<HTMLDialogElement>(null);

  if (!ready) return <p className="text-muted" role="status">Loading your saved progress</p>;

  const stats = overallStats(progress);
  const days = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (13 - i));
    const count = progress.activity.filter((a) => a.status !== "not-started" && dayKey(a.at) === date.toDateString()).length;
    return { date, count };
  });
  const peak = Math.max(1, ...days.map((d) => d.count));
  const recent = progress.activity.slice(0, 8);
  const hasData = stats.done + stats.active + progress.activity.length + Object.keys(progress.tasks).length > 0;

  return (
    <div className="space-y-12">
      {failed && <p role="alert" className="rounded border border-violet p-4">This browser is blocking storage, so progress will be lost when you close the page.</p>}

      <section className="grid gap-8 border-y border-line py-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="display text-7xl">{stats.percent}%</p>
          <p className="mb-3 text-muted">of the roadmap completed</p>
          <Bar percent={stats.percent} label="Overall completion" />
          <dl className="mt-6 flex gap-10">
            {[["Completed", stats.done], ["In progress", stats.active], ["Remaining", stats.remaining]].map(([label, value]) => (
              <div key={label}><dt className="text-sm text-muted">{label}</dt><dd className="font-mono text-2xl">{value}</dd></div>
            ))}
          </dl>
        </div>
        <div className="panel p-6">
          <h2 className="text-sm text-muted">Current stage</h2>
          <p className="display h3">Step {stats.current.number}: {stats.current.title}</p>
          <h2 className="mt-5 text-sm text-muted">Next recommended topic</h2>
          <p>{stats.next?.title ?? "All topics are completed."}</p>
          <ContinueButton className="btn btn-primary mt-6" startLabel="Continue learning" />
        </div>
      </section>

      <section className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="display h2">Completion by step</h2>
          <ul className="mt-6 space-y-5">
            {steps.map((s) => {
              const stat = stepStats(s, progress);
              return (
                <li key={s.slug}>
                  <Link href={`/roadmap/${s.slug}/`} className="mb-2 flex justify-between gap-4 text-sm hover:text-blue">
                    <span>{s.number}. {s.title}</span>
                    <span className="shrink-0 font-mono text-muted">{stat.done}/{stat.total}</span>
                  </Link>
                  <Bar percent={stat.percent} label={`Step ${s.number} completion`} />
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <h2 className="display h2">Activity, last 14 days</h2>
          <p className="mt-2 text-sm text-muted">Topic updates recorded in this browser.</p>
          <ol className="mt-6 flex h-40 items-end gap-1.5 border-b border-line">
            {days.map((d) => (
              <li key={d.date.toISOString()} className="flex h-full flex-1 flex-col justify-end" title={`${d.date.toLocaleDateString()}: ${d.count} updates`}>
                <span className="block bg-blue transition-[height] duration-500" style={{ height: `${(d.count / peak) * 100}%` }} />
                <span className="sr-only">{d.date.toLocaleDateString()}: {d.count} updates</span>
              </li>
            ))}
          </ol>
          <div className="mt-2 flex justify-between font-mono text-xs text-muted">
            <span>{days[0].date.toLocaleDateString(undefined, { day: "numeric", month: "short" })}</span>
            <span>Today</span>
          </div>
        </div>
      </section>

      <section>
        <h2 className="display h2">Recent activity</h2>
        {recent.length === 0 ? (
          <p className="panel mt-5 p-6 text-muted">No activity yet. Mark a topic as in progress or completed and it appears here.</p>
        ) : (
          <ul className="mt-5 border-t border-line">
            {recent.map((a, i) => {
              const topic = allTopics.find((t) => t.id === a.id);
              if (!topic) return null;
              return (
                <li key={`${a.at}-${i}`} className="flex flex-wrap justify-between gap-2 border-b border-line py-3">
                  <span>{labels[a.status]}: <Link className="link" href={`/roadmap/step-${topic.step}/#${topic.id}`}>{topic.title}</Link></span>
                  <time className="text-sm text-muted" dateTime={new Date(a.at).toISOString()}>{new Date(a.at).toLocaleString()}</time>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <button className="btn" disabled={!hasData} onClick={() => dialog.current?.showModal()} style={{ opacity: hasData ? 1 : 0.5 }}>Reset progress</button>
      <dialog ref={dialog} aria-labelledby="reset-title" className="panel m-auto w-[min(100%-2rem,28rem)] p-6 text-paper backdrop:bg-black/60">
        <h2 id="reset-title" className="display h3">Reset all progress?</h2>
        <p className="mt-2 text-muted">This removes every topic status, task tick and activity entry from this browser. It cannot be undone.</p>
        <form method="dialog" className="mt-6 flex justify-end gap-3">
          <button className="btn" autoFocus>Keep progress</button>
          <button className="btn btn-primary" onClick={() => store.reset()}>Reset progress</button>
        </form>
      </dialog>
    </div>
  );
}
