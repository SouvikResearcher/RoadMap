"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ExternalLink } from "lucide-react";
import { resources, linkNotes, costLabel, maxHours } from "@/data/resources";
import { steps } from "@/data/roadmap";
import { useTarget } from "@/hooks/use-target";

const unique = (values: string[]) => [...new Set(values)].sort();
const none = { step: "all", technology: "all", type: "all", cost: "all" };

export function Library() {
  const [filters, setFilters] = useState(none);
  const [sort, setSort] = useState("recommended");
  const [opened, setOpened] = useState<string | null>(null);

  useTarget(() => setFilters(none));

  const shown = resources
    .filter((r) =>
      (filters.step === "all" || r.step === Number(filters.step)) &&
      (filters.technology === "all" || r.technologies.includes(filters.technology)) &&
      (filters.type === "all" || r.type === filters.type) &&
      (filters.cost === "all" || costLabel(r.cost) === filters.cost))
    .sort((a, b) => (sort === "alphabetical" ? a.name.localeCompare(b.name) : sort === "duration" ? maxHours(a.duration) - maxHours(b.duration) || 0 : 0));

  const select = (label: string, value: string, onChange: (v: string) => void, options: [string, string][]) => (
    <label className="text-sm text-muted">
      {label}
      <select className="field mt-1" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    </label>
  );
  const filter = (key: keyof typeof none, label: string, values: [string, string][]) =>
    select(label, filters[key], (v) => setFilters({ ...filters, [key]: v }), [["all", "All"], ...values]);
  const same = (values: string[]): [string, string][] => values.map((v) => [v, v]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {filter("step", "Roadmap step", steps.map((s) => [String(s.number), `Step ${s.number}`]))}
        {filter("technology", "Technology", same(unique(resources.flatMap((r) => r.technologies))))}
        {filter("type", "Resource type", same(unique(resources.map((r) => r.type))))}
        {filter("cost", "Free or paid", same(unique(resources.map((r) => costLabel(r.cost)))))}
        {select("Sort by", sort, setSort, [["recommended", "Recommended order"], ["alphabetical", "Alphabetical"], ["duration", "Learning duration"]])}
      </div>
      <p className="mt-6 text-sm text-muted" aria-live="polite">Showing {shown.length} of {resources.length} resources{sort === "duration" && ", shortest first; unspecified and ongoing last"}</p>
      {shown.length === 0 && (
        <div className="panel mt-4 p-10 text-center">
          <p>No resources match these filters.</p>
          <button className="btn mt-4" onClick={() => setFilters(none)}>Clear filters</button>
        </div>
      )}
      <ul className="mt-3 border-t border-line">
        {shown.map((r) => (
          <li key={r.id} id={r.id} tabIndex={-1} className="grid gap-4 border-b border-line py-7 focus:bg-surface md:grid-cols-[1fr_12rem]">
            <div>
              <p className="text-sm text-muted">{r.provider}, {r.type}</p>
              <h2 className="display h3 mt-1">{r.name}</h2>
              <p className="mt-2 max-w-2xl">{r.description || "No description: the source is cut off here."}</p>
              {r.cutOff && <p className="mt-2 text-sm text-violet">Incomplete: this entry is cut off in the source.</p>}
              {linkNotes[r.id] && <p className="mt-2 text-sm text-muted">Site note: {linkNotes[r.id]}</p>}
              <p className="mt-3 font-mono text-xs text-muted">{r.technologies.join(", ")}</p>
            </div>
            <div className="space-y-1 text-sm">
              <p>{costLabel(r.cost)}</p>
              <p className="text-muted">{r.duration ?? "Duration not specified"}</p>
              <p><Link className="link" href={`/roadmap/step-${r.step}/`}>Roadmap step {r.step}</Link></p>
              {r.url ? (
                <a className="btn mt-3" href={r.url} target="_blank" rel="noopener noreferrer" onClick={() => { setOpened(r.id); window.setTimeout(() => setOpened(null), 2000); }}>
                  {opened === r.id ? <>Opened <Check size={15} /></> : <>Open resource <ExternalLink size={15} /></>}
                </a>
              ) : (
                <p className="pt-3 text-violet">No link in the source</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
