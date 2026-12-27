"use client";

import Link from "next/link";
import { useProgress } from "@/hooks/use-progress";
import { overallStats } from "@/lib/stats";

export function ContinueButton({ className = "btn", startLabel = "Start learning" }: { className?: string; startLabel?: string }) {
  const progress = useProgress();
  const { next, current, done, active } = overallStats(progress);
  const href = next ? `/roadmap/${current.slug}/#${next.id}` : "/dashboard/";
  return (
    <Link href={href} className={className}>
      {!next ? "Review your progress" : done + active ? "Continue learning" : startLabel}
    </Link>
  );
}
