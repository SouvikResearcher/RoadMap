import type { Project } from "@/types";

type Row = [step: number, title: string, difficulty: Project["difficulty"], technologies: string, description: string, objectives: string, plan: string, outcome: string];

const suggested: Row[] = [
  [1, "Dataset inspector CLI", "Beginner", "Python, Git", "A command-line tool that reports the shape, types and gaps of any CSV file.", "Practise functions and file handling; Handle errors cleanly; Use branches and pull requests", "Read the file with the csv module; Infer column types; Print a summary and write JSON; Add error handling; Publish with a README", "A small, documented repository other people can run."],
  [1, "Experiment log manager", "Beginner", "Python, Git", "Record, search and compare experiment settings stored as JSON files.", "Design classes; Use generators and decorators; Add type hints", "Define a Run class; Save and load runs; Add filtering; Type check the code", "A typed command-line app with a clean commit history."],
  [2, "Tabular prediction with honest evaluation", "Beginner", "Pandas, scikit-learn, XGBoost", "Predict an outcome from a public table and report results without leakage.", "Clean data; Build pipelines; Compare models fairly", "Explore and plot; Split once; Build a baseline; Try tree ensembles with cross-validation; Test a single time", "A notebook with a defensible metric table."],
  [2, "Data quality report", "Intermediate", "Pandas, Seaborn", "Generate an exploratory report that flags missing values, duplicates and outliers.", "Choose the right plot; Automate checks; Communicate findings", "List checks; Implement each as a function; Plot distributions; Summarize risks", "A reusable report for new datasets."],
  [3, "Image classifier with transfer learning", "Intermediate", "PyTorch, CUDA", "Fine-tune a pretrained vision model and analyse its mistakes.", "Write training loops; Use regularization; Read a confusion matrix", "Prepare splits; Train the head; Unfreeze layers; Analyse errors", "A trained model with an error analysis."],
  [3, "Small GPT from scratch", "Advanced", "PyTorch, Transformers", "Build and train a character-level decoder-only transformer.", "Implement attention; Understand tokenization; Monitor loss", "Tokenize text; Write attention and blocks; Train; Sample text", "A working model you can explain line by line."],
  [4, "Chat with your documents", "Intermediate", "Embeddings, Chroma, RAG", "Answer questions over your own files and show the supporting passages.", "Chunk and embed; Retrieve and rerank; Evaluate faithfulness", "Ingest documents; Index chunks; Retrieve; Generate with citations; Score on a golden set", "A question answering app with measured quality."],
  [4, "Prompt test bench", "Beginner", "LLMs", "Run prompt variants against fixed cases and compare scores.", "Write test cases; Use structured outputs; Measure consistency", "Collect cases; Define scoring; Run variants; Report differences", "Evidence for which prompt to ship."],
  [5, "Research assistant agent", "Advanced", "LangGraph, Pydantic", "An agent that searches a corpus, takes notes and drafts a brief with approval.", "Model state as a graph; Validate tool calls; Add human approval", "Define tools; Build the graph; Add memory; Add limits and approval; Test failures", "A traceable agent with safeguards."],
  [5, "Guarded tool-calling helper", "Intermediate", "Tool Use API, Guardrails AI", "A single agent that manages tasks and resists injected instructions.", "Design schemas; Retry safely; Defend against injection", "Define two tools; Validate arguments; Add retries; Write attack tests", "A test suite showing what the agent refuses to do."],
  [6, "Production model service", "Advanced", "FastAPI, Docker, GitHub Actions", "Package a model as an API with automated evaluation and deployment.", "Serve a model; Containerize; Automate release checks", "Write endpoints; Add tests; Build an image; Add CI; Deploy", "A live endpoint with a repeatable release process."],
  [6, "Observability add-on for an LLM app", "Intermediate", "LangFuse, LangSmith", "Add tracing, cost tracking and feedback to an earlier project.", "Trace calls; Track cost and latency; Version prompts", "Instrument calls; Log tokens; Collect feedback; Chart results", "A view of what your app does in real use."],
];

export const projects: Project[] = [
  {
    id: "roadmap-model-api",
    step: 6,
    origin: "roadmap",
    title: "Build a model serving API",
    description: "Named in the Step 6 resource notes, after the FastAPI tutorial. The roadmap gives no further specification.",
    sourceQuote: "Read the full tutorial. Then build a model serving API yourself.",
    difficulty: null,
    technologies: ["FastAPI"],
    objectives: [],
    steps: [],
    outcome: "",
  },
  {
    id: "roadmap-fcc",
    step: 1,
    origin: "roadmap",
    title: "freeCodeCamp certification projects",
    description: "Named in the Step 1 resource notes. The projects themselves are defined by freeCodeCamp.",
    sourceQuote: "Work through the projects they build the muscle memory you need.",
    difficulty: null,
    technologies: ["Python"],
    objectives: [],
    steps: [],
    outcome: "",
  },
  ...suggested.map(([step, title, difficulty, technologies, description, objectives, plan, outcome], i): Project => ({
    id: `suggested-${i + 1}`,
    step,
    origin: "suggested",
    title,
    description,
    difficulty,
    technologies: technologies.split(", "),
    objectives: objectives.split("; "),
    steps: plan.split("; "),
    outcome,
  })),
];
