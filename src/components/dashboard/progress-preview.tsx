"use client";

import Link from "next/link";
import { steps } from "@/data/roadmap";
import { useProgress } from "@/hooks/use-progress";
import { overallStats, stepStats } from "@/lib/stats";
import { Bar } from "@/components/ui/bar";

export function ProgressPreview() {
  const progress = useProgress();
  const overall = overallStats(progress);
  return (
    <div className="panel p-6 sm:p-8">
      <p className="display text-5xl">{overall.percent}%</p>
      <p className="text-muted">{overall.done} of {overall.total} topics completed in this browser</p>
      <ul className="mt-6 space-y-3">
        {steps.map((step) => {
          const stat = stepStats(step, progress);
          return (
            <li key={step.slug} className="grid grid-cols-[4rem_1fr_3rem] items-center gap-3 text-sm">
              <span>Step {step.number}</span>
              <Bar percent={stat.percent} label={`Step ${step.number} completion`} />
              <span className="text-right font-mono text-muted">{stat.percent}%</span>
            </li>
          );
        })}
      </ul>
      <Link href="/dashboard/" className="btn mt-7">Open your dashboard</Link>
    </div>
  );
}
