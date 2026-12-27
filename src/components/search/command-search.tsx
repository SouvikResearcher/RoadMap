"use client";

import { useRouter, usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { Command } from "cmdk";
import { Search } from "lucide-react";
import { search, type SearchItem } from "@/lib/search";
import { FOCUS_EVENT } from "@/hooks/use-target";

export function CommandSearch({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const router = useRouter();
  const path = usePathname();
  const [query, setQuery] = useState("");
  const results = useMemo(() => search(query), [query]);
  const kinds = [...new Set(results.map((r) => r.kind))];

  const close = (next: boolean) => {
    onOpenChange(next);
    if (!next) setQuery("");
  };

  const go = (item: SearchItem) => {
    const [target, hash] = item.href.split("#");
    close(false);
    if (hash && target === path) {
      window.history.replaceState(null, "", `#${hash}`);
      window.setTimeout(() => window.dispatchEvent(new CustomEvent(FOCUS_EVENT, { detail: hash })), 60);
    } else router.push(item.href);
  };

  return (
    <Command.Dialog open={open} onOpenChange={close} shouldFilter={false} label="Search the roadmap">
      <div className="panel overflow-hidden shadow-2xl">
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={18} className="text-muted" />
          <Command.Input value={query} onValueChange={setQuery} placeholder="Search topics, tools, courses, projects" className="h-14 w-full bg-transparent outline-none" />
          <button onClick={() => close(false)} className="font-mono text-xs text-muted">Esc</button>
        </div>
        <Command.List className="max-h-[60vh] overflow-y-auto pb-2">
          <Command.Empty className="px-4 py-10 text-center text-muted">Nothing matches “{query}”. Try a tool name such as Docker, or a topic such as chunking.</Command.Empty>
          {kinds.map((kind) => (
            <Command.Group key={kind} heading={kind}>
              {results.filter((r) => r.kind === kind).map((item) => (
                <Command.Item key={item.id} value={item.id} onSelect={() => go(item)}>
                  <div className="text-sm font-medium">{item.title}</div>
                  <div className="line-clamp-1 text-xs text-muted">{item.detail}</div>
                </Command.Item>
              ))}
            </Command.Group>
          ))}
        </Command.List>
      </div>
    </Command.Dialog>
  );
}
