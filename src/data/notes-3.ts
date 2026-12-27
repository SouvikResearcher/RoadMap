import type { TopicNote } from "@/types";
import { note } from "./notes-1";

type Row = Parameters<typeof note>[0];

export const step5: TopicNote[] = ([
  ["What makes an agent", "A model that observes, remembers, plans and acts toward a goal.", "The four parts give you a way to design and debug one.", "Observation; State; Planning; Actions", "Sketch these four parts for an agent you want to build.", [1]],
  ["ReAct", "Alternating reasoning with actions and reading the results.", "It underlies many agent designs.", "Thought and action loop; Observations; Stop conditions; Step limits", "Implement the loop by hand before using a framework.", [2]],
  ["Tool use", "The model requests a function call described by a schema; your code runs it.", "It connects language models to real systems.", "Schemas; Arguments; Tool results; Permissions", "Give a model two tools and handle invalid arguments.", [1, 2]],
  ["Planning patterns", "Ways to think ahead, branch, or review work.", "Harder tasks benefit from structure beyond a single loop.", "Plan then execute; Branch search; Self-review; Replanning", "Add a reflection step and check whether it improves results.", [1]],
  ["Memory", "What the agent keeps within and between conversations.", "Too little loses context; too much adds noise and cost.", "Short-term state; Long-term store; Episodic records; Facts", "Add memory that persists across two sessions.", [1, 2]],
  ["Multi-agent systems", "Several agents with divided roles and a way to coordinate.", "Useful when tasks separate cleanly, costly when they do not.", "Orchestrator; Supervisor; Handoffs; Debate", "Compare one agent with a two-agent version on the same task.", [1, 2]],
  ["Failure modes", "Common ways agents go wrong.", "Guarding against them is what makes an agent usable.", "Invented arguments; Loop limits; Drift; Budgets", "Trigger each failure in a test and add a safeguard.", [1]],
  ["LangGraph", "A framework that models agents as graphs of state transitions.", "The roadmap marks it as the one to learn deeply.", "Nodes; Edges; Shared state; Checkpoints", "Build an agent with a conditional edge and saved state.", [1, 2]],
  ["LlamaIndex Workflows", "Orchestration where steps react to events.", "It fits agents that work heavily with documents.", "Events; Steps; Async execution; Document tools", "Recreate a small document question flow with events.", []],
  ["CrewAI", "A framework built around agents with roles and tasks.", "It is a quick way to prototype role-based workflows.", "Roles; Tasks; Crews; Processes", "Prototype a researcher and writer pair.", []],
  ["OpenAI Agents SDK", "A toolkit with tools, handoffs and guardrails.", "Relevant if you build on OpenAI models.", "Agents; Handoffs; Guardrails; Tracing", "Build a triage agent that hands off to a specialist.", []],
  ["Anthropic Tool Use API", "Function calling with Claude models.", "It shows tool use directly, without a framework in between.", "Tool definitions; tool_use blocks; tool_result; Error returns", "Write the request and tool-result loop yourself.", []],
  ["Guardrails", "Checks on what goes into and comes out of a model.", "They limit harmful or malformed behaviour.", "Input checks; Output checks; Filtering; Policies", "Wrap an agent with input and output validation.", [1]],
  ["Prompt injection", "Hostile text that tries to override your instructions.", "Any agent reading outside content is exposed.", "Direct and indirect injection; Least privilege; Isolation; Approval", "Attack your own agent with a poisoned document, then limit what it can do.", [1]],
  ["Human in the loop", "Pausing for a person before consequential actions.", "Approval prevents costly or irreversible mistakes.", "Interrupts; Approval points; Resume; Audit trail", "Require approval before any action that writes or sends.", [1, 2]],
  ["Validated outputs", "Parsing model replies into typed objects.", "Validation turns vague text into data your code can trust.", "Pydantic models; instructor; Validation errors; Re-asking", "Validate tool arguments with a model and retry on failure.", [1]],
  ["Retries and errors", "Deciding what happens when a tool call fails.", "External services fail, and agents must not spiral.", "Backoff; Timeouts; Idempotency; Fallbacks", "Simulate a failing tool and recover within a fixed budget.", [1]],
] as Row[]).map(note);

export const step6: TopicNote[] = ([
  ["Experiment tracking", "Logging settings, metrics and artifacts for every run.", "You cannot compare or reproduce what you did not record.", "Runs; Parameters; Metrics; Artifacts", "Track five runs and explain which one wins and why.", [1]],
  ["Model registry", "A catalogue of model versions and their stage.", "Teams need to know which model is live and how to roll back.", "Versions; Stages; Lineage; Rollback", "Register two versions and promote one.", [1]],
  ["Data versioning", "Tracking dataset versions next to code.", "A result is only reproducible with the exact data.", "Remotes; Data hashes; Pipelines; Git pointers", "Version a dataset with DVC and restore an older one.", [1]],
  ["Evaluation pipelines", "Automated quality checks before release.", "They stop a worse model from shipping.", "Thresholds; Test sets; Slices; Regression checks", "Fail a build when a metric drops below a set value.", [1]],
  ["CI/CD for ML", "Automating training, testing and deployment.", "Manual releases are slow and error-prone.", "Workflows; Triggers; Secrets; Deploy gates", "Write a GitHub Actions workflow that evaluates on every push.", [1]],
  ["FastAPI", "A Python framework for building typed HTTP APIs.", "It is how other software reaches your model.", "Routes; Request models; Async; Health checks", "Serve a model behind a predict endpoint.", [2]],
  ["Docker", "Packaging an app with its dependencies.", "The same image runs on your laptop and on a server.", "Images; Containers; Layers; Ports", "Containerize your API and run it on another machine.", [2]],
  ["Inference Endpoints", "Hosted deployment for Hugging Face models.", "It skips server management for transformer models.", "Instances; Autoscaling; Authentication; Cost", "Deploy a small model and call it from your app.", []],
  ["SageMaker and Vertex AI", "Managed ML platforms from AWS and Google.", "They are common in larger organisations.", "Endpoints; Pipelines; IAM; Quotas", "Read one platform's deployment guide and estimate monthly cost.", []],
  ["Serverless GPUs", "GPU inference billed by use.", "It can be cheaper for uneven traffic.", "Cold starts; Scaling to zero; Per-second billing; Images", "Deploy one function and measure cold and warm latency.", []],
  ["Streaming", "Sending output as it is generated.", "Users perceive streamed replies as much faster.", "Server-sent events; WebSockets; Backpressure; Cancellation", "Stream tokens from your API to a web page.", [2]],
  ["LLM observability", "Recording the calls and steps inside an AI application.", "Traces show where a bad answer came from.", "Traces; Spans; Inputs and outputs; Sampling", "Trace a RAG request end to end.", [3]],
  ["Cost monitoring", "Attributing tokens and spend to requests.", "Unwatched usage can grow quickly.", "Per-request cost; Budgets; Alerts; Attribution", "Show daily cost per feature from your logs.", [3]],
  ["Latency profiling", "Finding the slow parts of a pipeline.", "Optimising the wrong stage wastes effort.", "Percentiles; Time to first token; Breakdown; Caching", "Report median and tail latency per stage, then improve the slowest.", [3]],
  ["Feedback collection", "Capturing explicit and implicit user signals.", "Real use reveals failures your tests missed.", "Ratings; Implicit signals; Consent; Review queue", "Add thumbs up and down and link each to its trace.", [3]],
  ["Prompt versioning", "Recording which prompt produced which result.", "Prompt changes are releases and need to be measurable.", "Version ids; Rollout; Comparison; Rollback", "Tag each request with a prompt version and compare two.", [3]],
] as Row[]).map(note);
