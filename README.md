# Rahul Sharma — Portfolio

Personal portfolio of Rahul Sharma, AI Automation Developer & Full Stack Engineer.

Built with React, TypeScript, Vite and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # output in dist/
```

## Editing content

All text lives in `src/data/portfolio.ts`: profile, skills, experience and projects.
Experience durations and the total are calculated from each job's `start`/`end` month.

Project images: drop a file named after the project `id` into `src/assets/projects/`
(for example `bigstt.png`) and it appears on that card.

## Resume

`resume/Rahul_Sharma_Resume.tex` is the LaTeX source; compile with `pdflatex` or Overleaf.
