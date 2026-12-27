"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useScroll } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { steps } from "@/data/roadmap";
import { useProgress } from "@/hooks/use-progress";
import { overallStats, stepStats } from "@/lib/stats";
import { Bar } from "@/components/ui/bar";

export function RoadmapView() {
  const progress = useProgress();
  const current = overallStats(progress).current.number;
  const [picked, setPicked] = useState<number | null>(null);
  const [topicsOpen, setTopicsOpen] = useState<number | null>(null);
  const selected = picked ?? current;
  const step = steps[selected - 1];
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 60%"] });

  const detail = (s: typeof step) => {
    const stat = stepStats(s, progress);
    const expanded = topicsOpen === s.number;
    return (
      <div className="panel p-5 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-sm text-muted">Step {s.number}, {s.duration}, {s.commitment}</p>
            <h2 className="display h2 mt-2">{s.title}</h2>
            <p className="lead mt-4">{s.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/roadmap/${s.slug}/`} className="btn btn-primary">Explore details</Link>
              <button className="btn" aria-expanded={expanded} onClick={() => setTopicsOpen(expanded ? null : s.number)}>
                {expanded ? "Hide topics" : `Show ${s.topics.length} topics`}
                <ChevronDown size={16} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
              </button>
            </div>
          </div>
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-muted">Learning categories</dt>
              <dd>{s.groups.map((g) => g.name).join(", ")}</dd>
            </div>
            <div>
              <dt className="text-muted">Technologies</dt>
              <dd className="font-mono">{s.technologies.join(", ")}</dd>
            </div>
            <div>
              <dt className="mb-2 flex justify-between text-muted"><span>{stat.label}</span><span>{stat.percent}%</span></dt>
              <dd><Bar percent={stat.percent} label={`Step ${s.number} completion`} /></dd>
            </div>
          </dl>
        </div>
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="mt-8 grid gap-8 border-t border-line pt-6 md:grid-cols-2 lg:grid-cols-3">
                {s.groups.map((g) => (
                  <div key={g.name}>
                    <h3 className="display text-xl">{g.name}</h3>
                    <ul className="mt-2 text-sm">
                      {g.topics.map((t) => (
                        <li key={t.id}>
                          <Link href={`/roadmap/${s.slug}/#${t.id}`} className="flex items-center justify-between gap-2 py-1.5 text-muted hover:text-paper">
                            {t.title}
                            {progress.topics[t.id] === "completed" && <Check size={14} className="text-done" aria-label="Completed" />}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const node = (number: number, percent: number) => (
    <span className={`relative z-10 grid size-12 shrink-0 place-items-center rounded-full border bg-ink font-mono transition-colors ${selected === number ? "border-blue text-blue" : "border-line"}`}>
      {percent === 100 ? <Check size={18} className="text-done" /> : number}
    </span>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="hidden lg:block">
        <div className="relative">
          <span aria-hidden className="absolute inset-x-[8.33%] top-6 h-px bg-line" />
          <motion.span aria-hidden className="absolute left-[8.33%] top-6 h-px w-[83.33%] origin-left bg-blue" initial={{ scaleX: 0 }} animate={{ scaleX: (selected - 1) / 5 }} transition={{ duration: 0.5 }} />
          <ul className="grid grid-cols-6">
            {steps.map((s) => {
              const stat = stepStats(s, progress);
              return (
                <li key={s.slug}>
                  <button onClick={() => setPicked(s.number)} aria-pressed={selected === s.number} className="group flex w-full flex-col items-center px-2 text-center">
                    {node(s.number, stat.percent)}
                    <span className={`display mt-4 text-lg leading-tight transition-colors group-hover:text-paper ${selected === s.number ? "" : "text-muted"}`}>{s.title}</span>
                    <span className="mt-2 font-mono text-xs text-muted">{s.duration}, {stat.percent}%</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <motion.div key={selected} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-10">{detail(step)}</motion.div>
      </div>

      <ol ref={list} className="relative lg:hidden">
        <span aria-hidden className="absolute bottom-0 left-6 top-0 w-px bg-line" />
        <motion.span aria-hidden className="absolute bottom-0 left-6 top-0 w-px origin-top bg-blue" style={{ scaleY: scrollYProgress }} />
        {steps.map((s) => (
          <li key={s.slug} className="relative mb-6 flex gap-3">
            {node(s.number, stepStats(s, progress).percent)}
            <div className="min-w-0 flex-1">{detail(s)}</div>
          </li>
        ))}
      </ol>
    </MotionConfig>
  );
}
