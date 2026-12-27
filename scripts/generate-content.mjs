import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const source = readFileSync(new URL("content/roadmap.md", root), "utf8");
const clean = (text) => text.replace(/\\([+|.\-&,_*#()!])/g, "$1").trim();
const plain = (text) => clean(text).replace(/\*\*/g, "");

const steps = [];
let step, group, resource;
let title = "";

for (const raw of source.split(/\r?\n/)) {
  const line = clean(raw);
  if (!line) continue;
  let match;
  if ((match = line.match(/^# \*\*Step (\d+): (.+)\*\*$/))) {
    step = { number: Number(match[1]), title: match[2], duration: "", commitment: "", intro: "", groups: [], resources: [], cutOff: [] };
    steps.push(step);
    group = resource = undefined;
  } else if (!step) {
    title ||= plain(line.replace(/^#\s*/, ""));
  } else if ((match = line.match(/^\*Estimated time: (.+?) \| (.+)\*$/))) {
    step.duration = match[1];
    step.commitment = match[2];
  } else if ((match = line.match(/^## \*\*What You Need to Learn: (.+)\*\*$/))) {
    group = { name: match[1], items: [] };
    step.groups.push(group);
  } else if (line.startsWith("## **How to Learn It")) {
    group = undefined;
  } else if ((match = line.match(/^\*\(Section cut off in screenshot: (.+)\)\*$/))) {
    step.cutOff.push(match[1]);
  } else if ((match = line.match(/^\d+\. \*\*(.+?)\s*★\*\*\s*(.*)$/))) {
    const meta = match[2].match(/^\((.+?) \| (.+?)\)$/);
    resource = {
      id: `r${step.number}-${step.resources.length + 1}`,
      step: step.number,
      name: match[1],
      duration: meta ? meta[1] : null,
      cost: meta ? meta[2] : null,
      url: null,
      description: "",
      cutOff: match[2].includes("cut off"),
    };
    step.resources.push(resource);
  } else if (resource && (match = line.match(/^\* Link: \[.*?\]\((.+)\)$/))) {
    resource.url = clean(match[1]);
  } else if (resource && line.startsWith("* ")) {
    const text = line.slice(2);
    if (text.includes("*(cut off in screenshot)*")) resource.cutOff = true;
    resource.description = plain(text.replace("*(cut off in screenshot)*", ""));
  } else if (group && line.startsWith("* ")) {
    group.items.push(plain(line.slice(2)));
  } else if (!group && !resource && !step.intro) {
    step.intro = plain(line);
  }
}

const banner = `import type { SourceStep } from "@/types";\n\n`;
writeFileSync(
  new URL("src/data/source.generated.ts", root),
  `${banner}export const sourceTitle = ${JSON.stringify(title)};\n\nexport const sourceSteps: SourceStep[] = ${JSON.stringify(steps, null, 2)};\n`,
);

for (const item of steps) {
  console.log(`Step ${item.number}: ${item.groups.map((g) => g.items.length).join("+")} topics, ${item.resources.length} resources, cut off: ${item.cutOff.length}`);
}
