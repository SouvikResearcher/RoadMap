# AI Engineer Roadmap

A static Next.js learning platform built from `content/roadmap.md`.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example npm run build
npm start
```

The build writes a static site to `out/`.

## Deploy to GitHub Pages

1. Create an empty repository on GitHub.
2. In the repository, open Settings, then Pages, and set Source to GitHub Actions.
3. In this folder, run:

```bash
git init -b main
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. It reads the base path from GitHub, so a repository sub-path needs no code change.

`NEXT_PUBLIC_SITE_URL` sets the absolute address used for social preview images.

## Content

| What | Where | Origin |
| --- | --- | --- |
| Steps, durations, bullets, resources, links | `content/roadmap.md` | Original roadmap, unchanged |
| Topic explanations, concepts, objectives | `src/data/notes-*.ts` | Added |
| Step summaries, technologies, tasks | `src/data/steps.ts` | Added |
| Provider, type and technology tags, link notes | `src/data/resources.ts` | Added |
| Projects | `src/data/projects.ts` | Two named in the roadmap, twelve suggested |

`npm run generate` rebuilds `src/data/source.generated.ts` from the Markdown. Topic ids follow bullet order, so reordering bullets moves saved progress and notes with them.

## Progress

Saved in the browser's `localStorage` under `ai-roadmap-progress-v1`. It does not sync between devices.
