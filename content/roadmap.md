# **As an AI Engineer at Google, if I had to start over again, this is exactly what I'd learn**

# **Step 1: Python \+ Git & Engineering Foundations**

*Estimated time: 3–4 weeks \| 1–2 hours per day*

Python is the primary language of AI engineering. Every major AI framework PyTorch, TensorFlow, Hugging Face, LangChain is Python-first. Git and version control are non-negotiable in any professional team. Learn these together before touching any AI tooling.

## **What You Need to Learn: Python**

* Variables, data types, conditionals, loops the absolute fundamentals  
* Functions, arguments, return values, scope, and why reusable code matters  
* Lists, dicts, tuples, sets understanding which to use and when  
* Modules, imports, file handling (reading CSV, JSON, text files)  
* Exception handling and debugging reading tracebacks, fixing errors  
* OOP basics: classes, methods, inheritance used heavily in ML frameworks  
* List comprehensions, generators, decorators Pythonic patterns used in real AI code  
* Type hints and docstrings essential for production AI codebases

## **What You Need to Learn: Git \+ GitHub**

* Core commands: init, clone, add, commit, push, pull, status, log  
* Branching: creating, merging, rebasing, resolving conflicts  
* .gitignore: excluding secrets, model checkpoints, large data files  
* Pull requests: the standard collaborative workflow in every AI team  
* git stash, reset, revert undoing mistakes safely

## **How to Learn It**

1. **Python.org Official Tutorial ★** (8–10 hrs \| Free)  
   * Link: [https\://docs.python.org/3/tutorial/](https://docs.python.org/3/tutorial/)  
   * Start with Chapters 3–9. Do not read passively open a terminal and run every example yourself. The official docs are dense but accurate and always current.  
2. **freeCodeCamp Scientific Computing with Python ★** (20 hrs \| Free)  
   * Link: [https\://www\.freecodecamp.org/learn/scientific-computing-with-python/](https://www.freecodecamp.org/learn/scientific-computing-with-python/)  
   * Hands-on certification path. Covers all fundamentals including OOP. Work through the projects they build the muscle memory you need.  
3. **Pro Git Book (Chapters 1–3, 5\) ★** (4–6 hrs \| Free)  
   * Link: [https\://git-scm.com/book/en/v2](https://git-scm.com/book/en/v2)  
   * Free, authoritative, and complete. Read chapters 1–3 for the core workflow. Chapter 5 for distributed Git patterns used in team environments.

*(Section cut off in screenshot: Build This Before Moving On)*

# **Step 2: Data Handling \+ ML Foundations**

*Estimated time: 4–5 weeks \| 1–2 hours per day*

Machine learning runs on data. Before writing a single model, you need to be fluent in loading, cleaning, transforming, and understanding data. Weak data handling is the most common reason AI projects fail.

## **What You Need to Learn: Data**

* Pandas: loading CSV/Excel/JSON, filtering, grouping, merging DataFrames  
* NumPy: arrays, broadcasting, vectorized operations the foundation of all ML math  
* Matplotlib \+ Seaborn: visualizing distributions, correlations, outliers  
* Data cleaning: missing values, duplicates, type conversions, outlier detection  
* Feature engineering: creating useful inputs from raw data  
* Scaling and normalization: why it matters and when to apply it

## **What You Need to Learn: ML Fundamentals**

* Supervised vs unsupervised learning: framing problems correctly  
* Train/validation/test splits: why you need all three  
* Linear regression, logistic regression: the mathematical foundations  
* Decision trees, random forests, gradient boosting (XGBoost/LightGBM)  
* Model evaluation: accuracy, precision, recall, F1, AUC-ROC, RMSE  
* Overfitting, underfitting, regularization diagnosing and fixing model issues  
* Scikit-learn API: fit, predict, pipelines, cross-validation

## **How to Learn It**

1. **Kaggle Python \+ Pandas \+ ML Courses ★** (20–25 hrs \| Free)  
   * Link: [https\://www\.kaggle.com/learn](https://www.kaggle.com/learn)  
   * Work through: Intro to Programming, Python, Pandas, Intro to ML, Intermediate ML in that order. Each is 3–5 hours. Kaggle's courses are concise, practical, and free. Complete every exercise.  
2. **fast.ai Practical Deep Learning (Part 1\) ★** (Ongoing \| Free)  
   * Link: [https\://course.fast.ai/](https://course.fast.ai/)  
   * After completing Kaggle fundamentals, start Lesson 1 here. fast.ai is top-down: you build working models first, then understand the theory. This is the fastest way to productive ML intuition.  
3. **Hands-On ML with Scikit-Learn, Keras & TensorFlow (3rd Ed) Chapters 1–8 ★** (Ongoing \| Paid/Library)  
   * Link: [https\://www\.oreilly.com/library/view/hands-on-machine-learning/9781098125967/](https://www.oreilly.com/library/view/hands-on-machine-learning/9781098125967/)  
   * The most comprehensive ML textbook available. Read Chapter 1–2 for the landscape, then Chapters 4–8 for core ML algorithms. Use the GitHub notebooks alongside.

# **Step 3: Deep Learning \+ Transformers**

*Estimated time: 4–5 weeks \| 1–2 hours per day*

Deep learning is the foundation of modern AI. Transformers specifically power every major language model, image model, and multimodal system in 2026\. You need to understand how they work to build anything meaningful on top of them.

## **What You Need to Learn: Deep Learning**

* Neural networks from scratch: forward pass, backpropagation, gradient descent  
* PyTorch fundamentals: tensors, autograd, Dataset, DataLoader, training loops  
* CNNs: convolutions, pooling, image classification, transfer learning  
* RNNs and LSTMs: sequence modeling, why they were replaced by transformers  
* Regularization: dropout, batch normalization, weight decay  
* GPU training: moving tensors to CUDA, training on Google Colab/Kaggle notebooks

## **What You Need to Learn: Transformers**

* Attention mechanism: queries, keys, values the core idea behind all modern LLMs  
* Transformer architecture: encoder, decoder, encoder-decoder variants  
* BERT vs GPT vs T5: understanding the design differences and when each is used  
* Tokenization: BPE, WordPiece, SentencePiece what happens to text before a model sees it  
* Hugging Face Transformers: loading models, tokenizers, pipelines, AutoModel  
* Fine-tuning pre-trained models: LoRA, QLoRA, full fine-tuning what each costs and delivers  
* Hugging Face Datasets: loading, processing, and uploading datasets

## **How to Learn It**

1. **fast.ai Practical Deep Learning (Lessons 1–8) ★** (30–40 hrs \| Free)  
   * Link: [https\://course.fast.ai/](https://course.fast.ai/)  
   * The best entry point into deep learning. Lessons 1–4 cover image and tabular models with PyTorch. Lessons 5–8 go into NLP and language models. Do the assignments.  
2. **Andrej Karpathy Neural Networks: Zero to Hero ★** (15–20 hrs \| Free)  
   * Link: [https\://karpathy.ai/zero-to-hero.html](https://karpathy.ai/zero-to-hero.html)  
   * Karpathy builds everything from scratch backpropagation, MLPs, transformers in pure Python. Watching this series gives you an understanding of transformers that most practitioners never develop. Watch all 8 videos.  
3. **Hugging Face NLP Course ★** (15 hrs \| Free)  
   * Link: [https\://huggingface.co/learn/nlp-course/chapter1/1](https://huggingface.co/learn/nlp-course/chapter1/1)  
   * The official course for the Hugging Face ecosystem. Chapters 1–4 are essential: pipeline API, fine-tuning, datasets. Chapters 5–8 cover advanced topics including building your own tokenizer.

*(Section cut off in screenshot: Build This Before Moving On)*

# **Step 4: LLMs \+ Prompt Engineering \+ RAG**

*Estimated time: 3–4 weeks \| 1–2 hours per day*

Large language models are the core of AI engineering in 2026\. Understanding how to work with them prompting, retrieval augmentation, function calling, evaluation is now a baseline expectation for any AI engineering role.

## **What You Need to Learn: LLMs**

* How LLMs work: pretraining, instruction tuning, RLHF, constitutional AI  
* Inference parameters: temperature, top-p, top-k, max tokens, stop sequences  
* Context windows: what they are, why they matter, how they constrain your architecture  
* Tokenization costs: counting tokens, managing prompts within context limits  
* Model families: GPT-4o, Claude 3.5/3.7, Gemini 2.0, Llama 3, Mistral, Qwen capabilities and tradeoffs  
* Running local LLMs: Ollama, llama.cpp, vLLM when and why to self-host

## **What You Need to Learn: Prompt Engineering**

* Zero-shot, few-shot, and chain-of-thought prompting  
* System prompts: structuring instructions for consistent behavior  
* Role prompting, persona prompting, structured output prompting  
* Prompt chaining: breaking complex tasks into sequential prompts  
* JSON mode and structured outputs: getting reliable structured responses from LLMs  
* Prompt evaluation: writing test cases for your prompts, measuring consistency

## **What You Need to Learn: RAG (Retrieval Augmented Generation)**

* Why RAG exists: giving LLMs access to private or recent knowledge  
* Embeddings: converting text to vectors for semantic search  
* Vector databases: Pinecone, Weaviate, Chroma, pgvector architecture and tradeoffs  
* Chunking strategies: fixed-size, semantic, recursive, sentence-window  
* Hybrid search: combining dense (vector) and sparse (BM25) retrieval  
* Reranking: cross-encoders, Cohere Rerank improving retrieval precision  
* Evaluation: RAGAS framework, measuring faithfulness, answer relevancy, context precision

## **How to Learn It**

1. **DeepLearning.AI Short Courses (LLMs) ★** (8–12 hrs \| Free)  
   * Link: [https\://www\.deeplearning.ai/short-courses/](https://www.deeplearning.ai/short-courses/)  
   * Complete these 5 courses in order: ChatGPT Prompt Engineering for Developers, Building Systems with the ChatGPT API, LangChain for LLM Application Development, Building and Evaluating Advanced RAG, Vector Databases: from Embeddings to Applications. Each is 1–2 hours.  
2. **Anthropic Prompt Engineering Guide ★** (3–4 hrs \| Free)  
   * Link: [https\://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview)  
   * Read the entire guide. Then read the cookbook. Anthropic's documentation is *(cut off in screenshot)*

# **Step 5: AI Agents \+ Tool Use \+ Orchestration**

*Estimated time: 3–4 weeks \| 1–2 hours per day*

AI agents are the frontier of applied AI engineering in 2026\. An agent uses an LLM to decide which tools to call, in what order, to complete a goal. This step covers the patterns, frameworks, and failure modes that every AI engineer needs to know.

## **What You Need to Learn: Agents**

* What makes an agent: perception, memory, planning, action  
* ReAct pattern: reasoning and acting in a loop the foundation of most agents  
* Tool use / function calling: how LLMs call external tools via JSON schemas  
* Planning patterns: plan-and-execute, tree-of-thought, reflection  
* Memory architectures: in-context, external (vector DB), episodic, semantic  
* Multi-agent systems: orchestrator-worker, supervisor, debate patterns  
* Agent failure modes: hallucination in tool calls, infinite loops, task drift

## **What You Need to Learn: Frameworks (2026)**

* **LangGraph** — The dominant framework for stateful, multi-step agents. Graph-based execution model. Learn this deeply.  
* **LlamaIndex Workflows** — Event-driven agent orchestration. Strong for document-heavy agents.  
* **CrewAI** — Multi-agent role-based framework. Good for complex workflows with specialized agents.  
* **OpenAI Agents SDK** — Native tool use, handoffs, and guardrails. Essential if building on GPT-4o.  
* **Anthropic Tool Use API** — Claude-native function calling. Read the full cookbook.

## **What You Need to Learn: Safety \+ Reliability**

* Guardrails: input validation, output validation, content filtering (NeMo Guardrails, Guardrails AI)  
* Prompt injection attacks: how they work and how to defend against them  
* Human-in-the-loop patterns: when and how to pause an agent for human approval  
* Structured outputs: using Pydantic models and instructor library for reliable outputs  
* Retry logic and error handling: what to do when tool calls fail

## **How to Learn It**

1. **LangChain Academy Introduction to LangGraph ★** (8–10 hrs \| Free)  
   * Link: [https\://academy.langchain.com/courses/intro-to-langgraph](https://academy.langchain.com/courses/intro-to-langgraph)  
   * The official LangGraph course. Covers state machines, conditional edges, human-in-the-loop, memory, and multi-agent architectures. Work through every module hands-on.  
2. **DeepLearning.AI AI Agents in LangGraph ★** (2 hrs \| Free)  
   * Link: [https\://www\.deeplearning.ai/short-courses/ai-agents-in-langgraph/](https://www.deeplearning.ai/short-courses/ai-agents-in-langgraph/)  
   * Short course building real agents: ReAct from scratch, agentic search, persistence, human-in-the-loop, essay writer multi-agent. 2 hours, entirely practical.

# **Step 6: MLOps \+ Deployment \+ Production AI**

*Estimated time: 3–4 weeks \| 1–2 hours per day*

A model that runs only on your laptop is not an AI product. This step covers the infrastructure, tooling, and practices needed to deploy, monitor, and iterate on AI systems in production. This is what separates AI engineers from data scientists.

## **What You Need to Learn: MLOps**

* Experiment tracking: MLflow, Weights & Biases logging runs, comparing experiments, reproducing results  
* Model registry: versioning models, staging vs production environments  
* Data versioning: DVC tracking datasets alongside code in Git  
* Model evaluation pipelines: automated testing of model quality before deployment  
* CI/CD for ML: GitHub Actions workflows that retrain, evaluate, and deploy models automatically

## **What You Need to Learn: Deployment**

* FastAPI: building model serving APIs the standard framework for ML endpoints  
* Docker: containerizing your model \+ API for reproducible deployment  
* Hugging Face Inference Endpoints: one-click model deployment for transformers  
* AWS SageMaker / Google Vertex AI: managed ML deployment for production scale  
* Modal / Replicate / Beam: serverless GPU inference for cost-efficient deployment  
* Streaming responses: server-sent events, websockets essential for LLM apps

## **What You Need to Learn: Observability**

* LLM observability: LangSmith, LangFuse, Arize Phoenix tracing LLM calls in production  
* Cost monitoring: tracking token usage and inference costs per request  
* Latency profiling: where your AI pipeline spends time and how to optimize it  
* Feedback collection: capturing user thumbs up/down, implicit signals for model improvement  
* Prompt versioning: tracking which prompt version is live and measuring its impact

## **How to Learn It**

1. **Weights & Biases MLOps Course ★** (8 hrs \| Free)  
   * Link: [https\://www\.wandb.courses/courses/mlops-course](https://www.wandb.courses/courses/mlops-course)  
   * Covers experiment tracking, model evaluation, CI/CD for ML, and monitoring. Practical, free, and uses real code. Complete all modules.  
2. **FastAPI Official Tutorial ★** (5–6 hrs \| Free)  
   * Link: [https\://fastapi.tiangolo.com/tutorial/](https://fastapi.tiangolo.com/tutorial/)  
   * Read the full tutorial. Then build a model serving API yourself. FastAPI is the standard for ML APIs async support, automatic OpenAPI docs, Pydantic validation. Essential skill.  
3. **LangSmith Documentation LLM Observability ★** *(cut off in screenshot)*

