"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { steps } from "@/data/roadmap";
import { resources, linkNotes, costLabel } from "@/data/resources";
import { projects } from "@/data/projects";
import { useProgress } from "@/hooks/use-progress";
import { useTarget } from "@/hooks/use-target";
import { store } from "@/lib/progress";
import { stepStats } from "@/lib/stats";
import { Bar } from "@/components/ui/bar";
import { CompleteBox, StatusControl } from "./status-control";

const sections = [["overview", "Overview"], ["why", "Why this matters"], ["learn", "What you need to learn"], ["topics", "Individual topics"], ["resources", "Resources"], ["tasks", "Implementation tasks"], ["projects", "Mini projects"], ["checklist", "Completion checklist"], ["next", "Next step"]];

export function StepLesson({ number }: { number: number }) {
  const step = steps[number - 1];
  const progress = useProgress();
  const [open, setOpen] = useState<string[]>([]);
  const stat = stepStats(step, progress);
  const next = steps[number];
  const own = resources.filter((r) => r.step === number);

  useTarget((id) => {
    if (step.topics.some((t) => t.id === id)) setOpen((list) => (list.includes(id) ? list : [...list, id]));
  });

  const toggle = (id: string) => setOpen((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  const allOpen = open.length === step.topics.length;

  return (
    <MotionConfig reducedMotion="user">
      <div className="wrap grid gap-12 py-12 lg:grid-cols-[14rem_1fr]">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-24 text-sm">
            <Link href="/roadmap/" className="link">All six steps</Link>
            <ul className="mt-5 border-l border-line">
              {sections.map(([id, label]) => (
                <li key={id}><a href={`#${id}`} className="block py-1.5 pl-4 text-muted hover:text-paper">{label}</a></li>
              ))}
            </ul>
            <p className="mb-2 mt-6 text-muted">{stat.done} of {stat.total} done</p>
            <Bar percent={stat.percent} label="Step completion" />
          </nav>
        </aside>

        <article className="min-w-0 space-y-16">
          <header id="overview">
            <p className="text-muted">Step {number} of 6, {step.duration}, {step.commitment}</p>
            <h1 className="display h1 mt-3">{step.title}</h1>
            <p className="mt-5 max-w-2xl">{step.summary}</p>
            <div className="mt-6 max-w-md lg:hidden">
              <p className="mb-2 text-sm text-muted">{stat.done} of {stat.total} done</p>
              <Bar percent={stat.percent} label="Step completion" />
            </div>
          </header>

          <section id="why">
            <h2 className="display h2">Why this matters</h2>
            <p className="display mt-5 max-w-3xl text-2xl leading-snug">{step.intro}</p>
            <p className="mt-3 text-sm text-muted">From the original roadmap.</p>
          </section>

          <section id="learn">
            <h2 className="display h2">What you need to learn</h2>
            <p className="mt-3 text-sm text-muted">The original roadmap list.</p>
            {step.groups.map((group) => (
              <div key={group.name} className="mt-7">
                <h3 className="display h3">{group.name}</h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-blue">
                  {group.topics.map((t) => <li key={t.id}>{t.original}</li>)}
                </ul>
              </div>
            ))}
          </section>

          <section id="topics">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="display h2">Individual topics</h2>
              <button className="btn" onClick={() => setOpen(allOpen ? [] : step.topics.map((t) => t.id))}>{allOpen ? "Collapse all" : "Expand all"}</button>
            </div>
            <p className="note mt-4 max-w-2xl text-sm text-muted">Explanations, concepts and objectives below are additions written for this site. The source gives no time estimate per topic; see each linked resource for its duration.</p>
            <ul className="mt-6 border-t border-line">
              {step.topics.map((topic) => {
                const status = progress.topics[topic.id] ?? "not-started";
                const expanded = open.includes(topic.id);
                return (
                  <li key={topic.id} id={topic.id} tabIndex={-1} className="border-b border-line">
                    <div className="flex items-center gap-2">
                      <CompleteBox checked={status === "completed"} label={`Mark ${topic.title} completed`} onChange={() => store.setStatus(topic.id, status === "completed" ? "not-started" : "completed")} />
                      <h3 className="min-w-0 flex-1">
                        <button onClick={() => toggle(topic.id)} aria-expanded={expanded} aria-controls={`${topic.id}-body`} className="flex w-full items-center justify-between gap-3 py-4 text-left">
                          <span>
                            <span className={`display block text-xl ${status === "completed" ? "text-muted" : ""}`}>{topic.title}</span>
                            <span className="text-xs text-muted">{topic.group}{status === "in-progress" && <span className="text-violet">, in progress</span>}</span>
                          </span>
                          <ChevronDown size={18} className={`shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`} />
                        </button>
                      </h3>
                    </div>
                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div id={`${topic.id}-body`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                          <div className="space-y-5 pb-7 sm:pl-13">
                            <div>
                              <h4 className="text-sm text-muted">From the roadmap</h4>
                              <p>{topic.original}</p>
                            </div>
                            <div className="note space-y-4">
                              <p>{topic.explain}</p>
                              <div><h4 className="text-sm text-muted">Why it matters</h4><p>{topic.why}</p></div>
                              <div><h4 className="text-sm text-muted">Key concepts</h4><p className="font-mono text-sm">{topic.concepts.join(", ")}</p></div>
                              <div><h4 className="text-sm text-muted">Practical objective</h4><p>{topic.objective}</p></div>
                            </div>
                            <div>
                              <h4 className="text-sm text-muted">Where to learn it</h4>
                              <ul>
                                {(topic.resourceIds.length ? own.filter((r) => topic.resourceIds.includes(r.id)) : []).map((r) => (
                                  <li key={r.id}>
                                    {r.url ? <a className="link" href={r.url} target="_blank" rel="noopener noreferrer">{r.name}</a> : <Link className="link" href={`/resources/#${r.id}`}>{r.name} (link cut off in source)</Link>}
                                    {r.duration && <span className="text-sm text-muted"> ({r.duration} for the whole resource)</span>}
                                  </li>
                                ))}
                                {!topic.resourceIds.length && <li className="text-muted">The roadmap names no specific resource for this topic.</li>}
                              </ul>
                            </div>
                            <StatusControl id={topic.id} status={status} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="resources">
            <h2 className="display h2">Recommended learning resources</h2>
            <ul className="mt-6 space-y-4">
              {own.map((r) => (
                <li key={r.id} className="panel p-5">
                  <h3 className="display h3">{r.name}</h3>
                  <p className="text-sm text-muted">{r.duration ?? "Duration not specified"}, {costLabel(r.cost)}</p>
                  {r.description && <p className="mt-3">{r.description}</p>}
                  {r.cutOff && <p className="mt-2 text-sm text-violet">Incomplete: this entry is cut off in the source.</p>}
                  {linkNotes[r.id] && <p className="mt-2 text-sm text-muted">Site note: {linkNotes[r.id]}</p>}
                  {r.url && <a href={r.url} target="_blank" rel="noopener noreferrer" className="btn mt-4">Open resource <ExternalLink size={15} /></a>}
                </li>
              ))}
            </ul>
            {step.cutOff.map((name) => (
              <p key={name} className="mt-4 rounded border border-dashed border-violet p-4 text-sm">The source section “{name}” is cut off for this step, so its content is not shown. The tasks and projects below are suggestions.</p>
            ))}
          </section>

          <section id="tasks">
            <h2 className="display h2">Practical implementation tasks</h2>
            <p className="mt-3 text-sm text-muted">Suggested additions, not from the original roadmap.</p>
            <ul className="mt-4">
              {step.tasks.map((task, i) => {
                const id = `task-${number}-${i}`;
                return (
                  <li key={id} className="flex items-center gap-2 border-b border-line py-2">
                    <CompleteBox checked={!!progress.tasks[id]} label={task} onChange={() => store.toggleTask(id)} />
                    <span aria-hidden>{task}</span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="projects">
            <h2 className="display h2">Mini projects</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {projects.filter((p) => p.step === number).map((p) => (
                <li key={p.id} className="panel p-5">
                  <p className="text-sm text-muted">{p.origin === "roadmap" ? "Named in the roadmap" : `Suggested, ${p.difficulty}`}</p>
                  <h3 className="display h3 mt-1">{p.title}</h3>
                  <p className="my-2 text-sm">{p.description}</p>
                  <Link href={`/projects/#${p.id}`} className="link text-sm">See the project</Link>
                </li>
              ))}
            </ul>
          </section>

          <section id="checklist">
            <h2 className="display h2">Completion checklist</h2>
            <p className="mt-3 text-muted" aria-live="polite">{stat.done === stat.total ? "Every topic in this step is completed." : `${stat.total - stat.done} topics left.`}</p>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {step.topics.map((t) => {
                const done = progress.topics[t.id] === "completed";
                return (
                  <li key={t.id} className="flex items-center gap-1 border-b border-line">
                    <CompleteBox checked={done} label={`${t.title} completed`} onChange={() => store.setStatus(t.id, done ? "not-started" : "completed")} />
                    <span aria-hidden className={done ? "text-muted line-through" : ""}>{t.title}</span>
                  </li>
                );
              })}
            </ul>
            {stat.done === stat.total && (
              <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8 }} className="mt-6 h-1 origin-left bg-done" />
            )}
          </section>

          <section id="next" className="border-t border-line pt-10">
            <h2 className="text-muted">Next learning step</h2>
            {next ? (
              <Link href={`/roadmap/${next.slug}/`} className="group mt-2 block">
                <span className="display h2 group-hover:text-blue">Step {next.number}: {next.title}</span>
                <span className="mt-2 block text-muted">{next.summary}</span>
              </Link>
            ) : (
              <Link href="/projects/" className="display h2 mt-2 block hover:text-blue">Put it together in the project library</Link>
            )}
          </section>
        </article>
      </div>
    </MotionConfig>
  );
}
