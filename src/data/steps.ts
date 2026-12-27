import type { StepExtra } from "@/types";

export const stepExtras: StepExtra[] = [
  {
    summary: "Write clean Python and work with Git the way a team does.",
    technologies: ["Python", "Git", "GitHub"],
    tasks: ["Build a command-line tool that reads a CSV file and prints a summary", "Handle missing files and bad rows with clear error messages", "Push it to GitHub and merge one change through a pull request"],
  },
  {
    summary: "Turn raw tables into clean data and honest baseline models.",
    technologies: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "scikit-learn", "XGBoost", "LightGBM"],
    tasks: ["Explore a public dataset and write down five findings with plots", "Train a baseline and an improved model inside a scikit-learn pipeline", "Report precision, recall and F1 on a test set you touched once"],
  },
  {
    summary: "Train neural networks and understand what is inside a transformer.",
    technologies: ["PyTorch", "Transformers", "Hugging Face", "LoRA", "QLoRA", "CUDA"],
    tasks: ["Train a network with a training loop you wrote yourself", "Implement self-attention and verify the tensor shapes", "Fine-tune a pretrained model and compare it with the untuned one"],
  },
  {
    summary: "Prompt language models well and ground them in your own documents.",
    technologies: ["LLMs", "Embeddings", "RAG", "Pinecone", "Weaviate", "Chroma", "pgvector", "BM25", "RAGAS", "Ollama", "vLLM"],
    tasks: ["Write a test set for one prompt and record a baseline score", "Build a retrieval pipeline over your own documents with cited answers", "Measure faithfulness and context precision, then improve one of them"],
  },
  {
    summary: "Give models tools, state and limits so they can finish multi-step work.",
    technologies: ["LangGraph", "LlamaIndex", "CrewAI", "OpenAI Agents SDK", "Tool Use API", "Pydantic", "Guardrails AI", "NeMo Guardrails"],
    tasks: ["Implement a ReAct loop with two tools and a step limit", "Rebuild it in LangGraph with a human approval step", "Test a prompt injection attempt and document the defence"],
  },
  {
    summary: "Ship, watch and improve AI systems that other people depend on.",
    technologies: ["MLflow", "Weights & Biases", "DVC", "FastAPI", "Docker", "GitHub Actions", "SageMaker", "Vertex AI", "LangSmith", "LangFuse"],
    tasks: ["Containerize a model API and deploy it", "Add a CI workflow that blocks a release when quality drops", "Trace requests and chart cost and latency"],
  },
];
