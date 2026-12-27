import type { Step, Topic, TopicNote } from "@/types";
import { sourceSteps, sourceTitle } from "./source.generated";
import { step1, step2 } from "./notes-1";
import { step3, step4 } from "./notes-2";
import { step5, step6 } from "./notes-3";
import { stepExtras } from "./steps";

const notes: TopicNote[][] = [step1, step2, step3, step4, step5, step6];

export const steps: Step[] = sourceSteps.map((source, stepIndex) => {
  let index = 0;
  const groups = source.groups.map((group) => ({
    name: group.name,
    topics: group.items.map((original): Topic => {
      const note = notes[stepIndex][index++];
      if (!note) throw new Error(`Missing note for step ${source.number} topic ${index}`);
      const { resources, title, ...rest } = note;
      return {
        ...rest,
        id: `s${source.number}-${index}`,
        step: source.number,
        group: group.name,
        title: title ?? original,
        original,
        resourceIds: resources.map((n) => `r${source.number}-${n}`),
      };
    }),
  }));
  if (index !== notes[stepIndex].length) throw new Error(`Unused notes in step ${source.number}`);
  return { ...source, ...stepExtras[stepIndex], slug: `step-${source.number}`, groups, topics: groups.flatMap((g) => g.topics) };
});

export const allTopics = steps.flatMap((step) => step.topics);

export const totalWeeks = steps.reduce(
  (total, step) => {
    const [low, high] = step.duration.match(/\d+/g)!.map(Number);
    return [total[0] + low, total[1] + high];
  },
  [0, 0],
);

export { sourceTitle };
