import type { TopicNote } from "@/types";

type Row = [title: string, explain: string, why: string, concepts: string, objective: string, resources: number[]];

export const note = ([title, explain, why, concepts, objective, resources]: Row): TopicNote => ({
  title,
  explain,
  why,
  concepts: concepts.split("; "),
  objective,
  resources,
});

export const step1: TopicNote[] = ([
  ["Python basics", "The core building blocks for storing values and controlling what a program does.", "Every later script, from data loading to agent loops, is built from these.", "Types; Boolean logic; for and while loops; Truthiness", "Write a command-line program that validates input and repeats until it is correct.", [1, 2]],
  ["Functions and scope", "Packaging logic behind a name, with inputs and outputs and clear variable visibility.", "Reusable functions keep experiments readable and testable.", "Parameters; Default arguments; Local and global scope; Return values", "Refactor a long script into small functions that each do one job.", [1, 2]],
  ["Core data structures", "The four built-in containers and the trade-offs between them.", "Choosing the right container affects speed and clarity in data pipelines.", "Mutability; Hashing; Ordering; Membership tests", "Count word frequencies in a text file using a dict and find unique words with a set.", [1, 2]],
  ["Modules and files", "Splitting code into importable files and reading data from disk.", "Datasets, configs and results all arrive as files.", "import system; pathlib; csv module; json module", "Read a CSV file, transform it and write the result as JSON.", [1, 2]],
  ["Exceptions and debugging", "Handling failures deliberately and tracing them to their cause.", "Long training and data jobs fail; readable tracebacks save hours.", "try and except; Raising errors; Tracebacks; Debugger breakpoints", "Make a file-processing script report bad rows without crashing.", [1, 2]],
  ["Object-oriented basics", "Grouping data and behaviour into classes that can be extended.", "PyTorch models and datasets are written as classes.", "Instances; __init__; Inheritance; Method overriding", "Write a base Dataset-like class and two subclasses that load different formats.", [1, 2]],
  ["Pythonic patterns", "Concise constructs for building, streaming and wrapping behaviour.", "They appear constantly in library code you will read.", "Comprehensions; yield; Lazy evaluation; Wrapper functions", "Stream a large file with a generator and time it with a decorator.", [1]],
  ["Type hints and docstrings", "Annotating what functions accept and return, and documenting why.", "They catch mistakes early and make tool schemas possible later.", "typing module; Optional values; Static checking; Docstring style", "Add type hints to an earlier project and run a type checker on it.", [1]],
  ["Core Git commands", "Recording, inspecting and sharing snapshots of your work.", "Version history lets you return to any experiment that worked.", "Working tree; Staging area; Commits; Remotes", "Publish a project to GitHub with a meaningful commit history.", [3]],
  ["Branching and merging", "Developing changes in parallel and combining them.", "Branches let you try ideas without breaking the working version.", "Branches; Merge commits; Rebase; Conflict markers", "Create a conflict on purpose and resolve it by hand.", [3]],
  [".gitignore", "Telling Git which files never to track.", "A committed API key or a large checkpoint is hard to remove from history.", "Ignore patterns; Secrets; Large files; Environment files", "Set up ignore rules for a project with a .env file and model weights.", [3]],
  ["Pull requests", "Proposing a branch for review before it is merged.", "Review is how teams keep quality and share knowledge.", "Forks; Code review; Diffs; Merge strategies", "Open a pull request, respond to a comment and merge it.", [3]],
  ["Undoing safely", "Setting work aside and reversing mistakes without losing history.", "Knowing what is destructive prevents lost work.", "Stash; Reset modes; Revert; Reflog", "Practise each command in a throwaway repository and note what it changes.", [3]],
] as Row[]).map(note);

export const step2: TopicNote[] = ([
  ["Pandas", "Loading and reshaping tabular data with DataFrames.", "Most real datasets arrive as tables that need reshaping.", "Indexing; groupby; merge; Data types", "Join two datasets and produce a grouped summary table.", [1]],
  ["NumPy", "Fast numerical computing on multi-dimensional arrays.", "Tensor libraries follow the same array and broadcasting model.", "Shapes; Broadcasting; Vectorization; Axes", "Replace a Python loop with a vectorized operation and compare run time.", [1, 3]],
  ["Visualization", "Plotting data to see its shape and problems.", "Plots reveal outliers and leakage that summary numbers hide.", "Histograms; Scatter plots; Heatmaps; Box plots", "Produce an exploratory report with a caption for each finding.", [1]],
  ["Data cleaning", "Finding and fixing gaps, duplicates and wrong types.", "A model trained on dirty data learns the dirt.", "Imputation; Deduplication; Type casting; Outlier rules", "Clean a messy CSV and record every decision you made.", [1, 3]],
  ["Feature engineering", "Turning raw columns into inputs a model can learn from.", "Good features often beat a more complex model.", "Encoding; Binning; Date features; Leakage", "Add three features to a dataset and measure their effect on validation score.", [1, 3]],
  ["Scaling and normalization", "Bringing features onto comparable ranges.", "Distance and gradient based methods are sensitive to scale.", "Standardization; Min-max scaling; Fit on train only; Skew", "Compare a model with and without scaling inside a pipeline.", [3]],
  ["Problem framing", "Deciding whether you have labels and what you are predicting.", "A wrongly framed problem cannot be fixed by tuning.", "Labels; Classification; Regression; Clustering", "Write the framing for three real problems: target, inputs and metric.", [1, 3]],
  ["Data splits", "Separating data for fitting, choosing and final testing.", "Without a held-out test set, reported performance is optimistic.", "Stratification; Leakage; Held-out test; Group splits", "Build a stratified three-way split and justify the ratios.", [1, 3]],
  ["Linear and logistic regression", "The simplest models for numbers and for classes.", "They are strong baselines and introduce loss and gradients.", "Coefficients; Loss functions; Sigmoid; Gradient descent", "Implement linear regression with NumPy and match scikit-learn.", [3]],
  ["Tree ensembles", "Decision trees combined by bagging or boosting.", "They remain very competitive on tabular data.", "Splits; Bagging; Boosting; Feature importance", "Compare a random forest and a boosted model on one dataset.", [1, 3]],
  ["Model evaluation", "Measuring performance with metrics that fit the problem.", "Accuracy alone misleads on imbalanced classes.", "Confusion matrix; Precision and recall; Thresholds; ROC curve", "Report several metrics for an imbalanced task and choose a threshold.", [1, 3]],
  ["Overfitting and regularization", "Diagnosing whether a model is too complex or too simple.", "It decides what to try next when results disappoint.", "Bias and variance; Learning curves; L1 and L2; Early stopping", "Plot learning curves and fix one overfit model.", [1, 3]],
  ["Scikit-learn API", "A consistent interface for preprocessing and modelling.", "Pipelines prevent leakage and make experiments reproducible.", "Estimators; Transformers; Pipeline; Cross-validation", "Put all preprocessing and the model into one cross-validated pipeline.", [1, 3]],
] as Row[]).map(note);
