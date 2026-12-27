import type { Resource, ResourceType } from "@/types";
import { sourceSteps } from "./source.generated";

const meta: Record<string, [provider: string, type: ResourceType, technologies: string]> = {
  "r1-1": ["Python.org", "Documentation", "Python"],
  "r1-2": ["freeCodeCamp", "Course", "Python"],
  "r1-3": ["git-scm.com", "Book", "Git, GitHub"],
  "r2-1": ["Kaggle", "Course", "Python, Pandas, scikit-learn"],
  "r2-2": ["fast.ai", "Course", "PyTorch, Deep learning"],
  "r2-3": ["O'Reilly", "Book", "scikit-learn, TensorFlow, Keras"],
  "r3-1": ["fast.ai", "Course", "PyTorch, Deep learning"],
  "r3-2": ["Andrej Karpathy", "Video series", "Python, Deep learning, Transformers"],
  "r3-3": ["Hugging Face", "Course", "Hugging Face, Transformers"],
  "r4-1": ["DeepLearning.AI", "Course", "LLMs, RAG, LangChain"],
  "r4-2": ["Anthropic", "Guide", "LLMs, Prompting"],
  "r5-1": ["LangChain", "Course", "LangGraph, Agents"],
  "r5-2": ["DeepLearning.AI", "Course", "LangGraph, Agents"],
  "r6-1": ["Weights & Biases", "Course", "Weights & Biases, MLOps"],
  "r6-2": ["FastAPI", "Documentation", "FastAPI, Python"],
  "r6-3": ["LangChain", "Documentation", "LangSmith"],
};

export const linkNotes: Record<string, string> = {
  "r1-2": "freeCodeCamp has since introduced a newer Python certification. This link may lead to an older version.",
  "r3-3": "Hugging Face renamed this course to the LLM Course in 2025.",
};

export const resources: Resource[] = sourceSteps.flatMap((step) =>
  step.resources.map((resource) => {
    const [provider, type, technologies] = meta[resource.id];
    return { ...resource, provider, type, technologies: technologies.split(", ") };
  }),
);

export const costLabel = (cost: string | null) => (cost === null ? "Not specified" : cost);

export const maxHours = (duration: string | null) => {
  const values = duration?.includes("hr") ? duration.match(/\d+/g) : null;
  return values ? Number(values[values.length - 1]) : Number.POSITIVE_INFINITY;
};
