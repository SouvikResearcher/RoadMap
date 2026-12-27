"use client";

import { useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { useTarget } from "@/hooks/use-target";
import type { Project } from "@/types";

export function ProjectList() {
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState<string | null>(null);

  useTarget((id) => {
    setStep(0);
    setOpen(id);
  });

  const match = (p: Project) => step === 0 || p.step === step;
  const original = projects.filter((p) => p.origin === "roadmap" && match(p));
  const suggested = projects.filter((p) => p.origin === "suggested" && match(p));

  const card = (p: Project) => (
    <li key={p.id} id={p.id} tabIndex={-1} className="panel p-6">
      <p className="text-sm text-muted">
        <Link className="link" href={`/roadmap/step-${p.step}/`}>Step {p.step}</Link>, {p.difficulty ?? "difficulty not specified"}, {p.technologies.join(", ")}
      </p>
      <h3 className="display h3 mt-3">{p.title}</h3>
      <p className="mt-2">{p.description}</p>
      {p.sourceQuote && <blockquote className="mt-3 border-l-2 border-line pl-4 text-muted">{p.sourceQuote}</blockquote>}
      {p.steps.length > 0 && (
        <details open={open === p.id} onToggle={(e) => { if (e.currentTarget.open) setOpen(p.id); else if (open === p.id) setOpen(null); }} className="mt-4">
          <summary className="btn list-none">{open === p.id ? "Hide plan" : "Show plan"}</summary>
          <div className="mt-5 space-y-4 text-sm">
            <div>
              <h4 className="text-muted">Learning objectives</h4>
              <ul className="list-disc pl-5">{p.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
            </div>
            <div>
              <h4 className="text-muted">Suggested implementation steps</h4>
              <ol className="list-decimal pl-5">{p.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            </div>
            <div>
              <h4 className="text-muted">Expected outcome</h4>
              <p>{p.outcome}</p>
            </div>
          </div>
        </details>
      )}
    </li>
  );

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by step">
        {[0, 1, 2, 3, 4, 5, 6].map((n) => (
          <button key={n} onClick={() => setStep(n)} aria-pressed={step === n} className={`btn ${step === n ? "btn-primary" : ""}`}>{n ? `Step ${n}` : "All steps"}</button>
        ))}
      </div>
      <h2 className="display h2 mt-12">From the original roadmap</h2>
      <p className="mt-2 text-muted">The source’s project sections are missing or cut off. These are the only build activities its resource notes mention.</p>
      {original.length ? <ul className="mt-6 grid items-start gap-4 md:grid-cols-2">{original.map(card)}</ul> : <p className="panel mt-6 p-6 text-muted">The original roadmap names no project for this step.</p>}
      <h2 className="display h2 mt-16">Additional suggested projects</h2>
      <p className="mt-2 text-muted">Written for this site. They are not part of the original roadmap.</p>
      <ul className="mt-6 grid items-start gap-4 md:grid-cols-2">{suggested.map(card)}</ul>
    </>
  );
}
