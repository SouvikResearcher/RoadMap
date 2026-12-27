import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { steps, totalWeeks, allTopics } from "@/data/roadmap";
import { resources } from "@/data/resources";
import { projects } from "@/data/projects";
import { Network } from "@/components/roadmap/network";
import { ProgressPreview } from "@/components/dashboard/progress-preview";
import { ContinueButton } from "@/components/dashboard/continue-button";

const featured = ["r1-1", "r3-2", "r4-2", "r5-1"].map((id) => resources.find((r) => r.id === id)!);

export default function Home() {
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-20">
          <div className="rise">
            <p className="text-sm font-medium tracking-wide text-blue">The roadmap to AI engineering</p>
            <h1 className="display h1 mt-4">From Python Fundamentals to <span className="whitespace-nowrap">Production-Ready</span> AI Engineer.</h1>
            <p className="lead mt-6">A structured, practical learning journey covering software engineering, machine learning, deep learning, LLMs, RAG, AI agents, and production AI systems.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/roadmap/" className="btn btn-primary">Explore the Roadmap</Link>
              <ContinueButton startLabel="Start Learning" />
            </div>
          </div>
          <Network />
        </div>
      </section>

      <section className="wrap py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <h2 className="display h2">Six steps, taken in order</h2>
          <p className="lead">{totalWeeks[0]} to {totalWeeks[1]} weeks at 1 to 2 hours a day, covering {allTopics.length} topics. The estimate adds up the six durations in the source roadmap.</p>
        </div>
        <ol className="mt-10 border-t border-line">
          {steps.map((step) => (
            <li key={step.slug} className="reveal border-b border-line">
              <Link href={`/roadmap/${step.slug}/`} className="group grid gap-x-8 gap-y-1 py-6 transition-colors hover:bg-surface md:grid-cols-[3rem_1.4fr_1.6fr_7rem]">
                <span className="display text-3xl text-muted group-hover:text-blue">{step.number}</span>
                <span className="display h3">{step.title}</span>
                <span className="text-sm text-muted">{step.summary}</span>
                <span className="font-mono text-sm md:text-right">{step.duration}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-surface py-20">
        <div className="wrap">
          <h2 className="display h2">Key technologies</h2>
          <dl className="mt-10 grid gap-x-10 md:grid-cols-2">
            {steps.map((step) => (
              <div key={step.slug} className="reveal grid grid-cols-[4.5rem_1fr] border-t border-line py-4">
                <dt className="text-muted">Step {step.number}</dt>
                <dd className="display text-xl leading-relaxed">{step.technologies.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="display h2">Where to start reading</h2>
          <p className="lead mt-4">A few of the free resources the roadmap recommends.</p>
          <Link href="/resources/" className="btn mt-6">Browse all {resources.length} resources</Link>
        </div>
        <ul className="border-t border-line">
          {featured.map((r) => (
            <li key={r.id} className="reveal border-b border-line">
              <a href={r.url!} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-5">
                <span>
                  <span className="display h3 block group-hover:text-blue">{r.name}</span>
                  <span className="text-sm text-muted">{r.provider}, Step {r.step}, {r.duration}</span>
                </span>
                <ArrowUpRight className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                <span className="sr-only">Opens in a new tab</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap py-10">
        <h2 className="display h2">Practise by building</h2>
        <p className="lead mt-4">These project ideas are suggestions added for this site, not part of the original roadmap.</p>
        <div className="reveal mt-8 grid gap-px border border-line bg-line md:grid-cols-3">
          {["suggested-1", "suggested-7", "suggested-11"].map((id) => {
            const p = projects.find((item) => item.id === id)!;
            return (
              <Link key={id} href={`/projects/#${id}`} className="bg-ink p-6 transition-colors hover:bg-surface">
                <span className="text-sm text-muted">Step {p.step}, {p.difficulty}</span>
                <h3 className="display h3 mt-8">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="wrap grid items-center gap-12 py-20 lg:grid-cols-2">
        <div>
          <h2 className="display h2">Your progress stays with you</h2>
          <p className="lead mt-4">Mark topics as in progress or completed. Progress is saved in this browser, with no account needed.</p>
        </div>
        <ProgressPreview />
      </section>

      <section className="border-t border-line pt-20">
        <div className="wrap">
          <h2 className="display h1 max-w-3xl">Step 1 takes three to four weeks. Begin with one topic.</h2>
          <ContinueButton className="btn btn-primary mt-8" />
        </div>
      </section>
    </>
  );
}
