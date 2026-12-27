"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { store } from "@/lib/progress";
import type { Status } from "@/types";

export function CompleteBox({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <label className="grid size-11 shrink-0 cursor-pointer place-items-center">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="sr-only">{label}</span>
      <span aria-hidden className={`grid size-6 place-items-center rounded border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-blue ${checked ? "border-done bg-done text-ink" : "border-muted"}`}>
        <AnimatePresence initial={false}>
          {checked && (
            <motion.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 500, damping: 22 }}>
              <Check size={16} strokeWidth={3} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </label>
  );
}

const options: [Status, string][] = [["not-started", "Not started"], ["in-progress", "In progress"], ["completed", "Completed"]];

export function StatusControl({ id, status }: { id: string; status: Status }) {
  return (
    <fieldset className="inline-flex flex-wrap overflow-hidden rounded border border-line">
      <legend className="sr-only">Topic status</legend>
      {options.map(([value, label]) => (
        <label key={value} className={`cursor-pointer px-3 py-2 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-blue ${status === value ? "bg-paper text-ink" : "text-muted hover:text-paper"}`}>
          <input type="radio" className="sr-only" name={`status-${id}`} checked={status === value} onChange={() => store.setStatus(id, value)} />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
