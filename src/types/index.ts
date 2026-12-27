export interface SourceResource {
  id: string;
  step: number;
  name: string;
  duration: string | null;
  cost: string | null;
  url: string | null;
  description: string;
  cutOff: boolean;
}

export interface SourceStep {
  number: number;
  title: string;
  duration: string;
  commitment: string;
  intro: string;
  groups: { name: string; items: string[] }[];
  resources: SourceResource[];
  cutOff: string[];
}

export interface TopicNote {
  title?: string;
  explain: string;
  why: string;
  concepts: string[];
  objective: string;
  resources: number[];
}

export interface Topic extends Omit<TopicNote, "title" | "resources"> {
  id: string;
  step: number;
  group: string;
  title: string;
  original: string;
  resourceIds: string[];
}

export interface StepExtra {
  summary: string;
  technologies: string[];
  tasks: string[];
}

export interface Step extends Omit<SourceStep, "groups">, StepExtra {
  slug: string;
  groups: { name: string; topics: Topic[] }[];
  topics: Topic[];
}

export type ResourceType = "Course" | "Documentation" | "Book" | "Video series" | "Guide";

export interface Resource extends SourceResource {
  provider: string;
  type: ResourceType;
  technologies: string[];
}

export interface Project {
  id: string;
  step: number;
  origin: "roadmap" | "suggested";
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | null;
  technologies: string[];
  objectives: string[];
  steps: string[];
  outcome: string;
  sourceQuote?: string;
}

export type Status = "not-started" | "in-progress" | "completed";
