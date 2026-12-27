import { projects } from "@/data/projects";
import { resources } from "@/data/resources";
import { steps } from "@/data/roadmap";

export interface SearchItem {
  id: string;
  kind: "Steps" | "Topics" | "Technologies" | "Courses and books" | "Documentation" | "Projects";
  title: string;
  detail: string;
  keywords: string;
  href: string;
}

export const searchIndex: SearchItem[] = [
  ...steps.map((s): SearchItem => ({ id: s.slug, kind: "Steps", title: `Step ${s.number}: ${s.title}`, detail: s.summary, keywords: s.intro, href: `/roadmap/${s.slug}/` })),
  ...steps.flatMap((s) =>
    s.topics.map((t): SearchItem => ({ id: t.id, kind: "Topics", title: t.title, detail: `Step ${s.number}. ${t.original}`, keywords: `${t.group} ${t.concepts.join(" ")}`, href: `/roadmap/${s.slug}/#${t.id}` })),
  ),
  ...steps.flatMap((s) =>
    s.technologies.map((name): SearchItem => ({ id: `tech-${s.number}-${name}`, kind: "Technologies", title: name, detail: `Covered in Step ${s.number}: ${s.title}`, keywords: "", href: `/roadmap/${s.slug}/` })),
  ),
  ...resources.map((r): SearchItem => ({ id: r.id, kind: r.type === "Documentation" ? "Documentation" : "Courses and books", title: r.name, detail: r.description || "Description cut off in the source.", keywords: `${r.provider} ${r.technologies.join(" ")}`, href: `/resources/#${r.id}` })),
  ...projects.map((p): SearchItem => ({ id: p.id, kind: "Projects", title: p.title, detail: p.description, keywords: p.technologies.join(" "), href: `/projects/#${p.id}` })),
];

export function search(query: string): SearchItem[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return searchIndex.filter((item) => item.kind === "Steps");
  return searchIndex
    .map((item) => {
      const title = item.title.toLowerCase();
      const all = `${title} ${item.detail} ${item.keywords}`.toLowerCase();
      if (!words.every((w) => all.includes(w))) return null;
      return { item, score: words.filter((w) => title.includes(w)).length * 2 + (title.startsWith(words[0]) ? 1 : 0) };
    })
    .filter((hit) => hit !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 30)
    .map((hit) => hit.item);
}
