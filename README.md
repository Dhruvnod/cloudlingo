# cloudlingo

A Duolingo-style app that takes you from the basics to job-ready as an **ML/AI Engineer, with LLMs as the frontier**.
The path follows what real job postings ask for: Python and ML foundations first, then LLMs, RAG, agents,
evals and production, then deeper ML and an interview sprint.

It has two courses, switched at the top of the Learn screen:

- **Career path**: the ML/AI Engineer path. The first unit, **The Line That Learns**, is ready (7 lessons on how a
  model learns by gradient descent).
- **Applied GenAI**: a university course on applied generative AI, section by section, from a straight line to
  backpropagation. Sections 01–04 are ready: What Is Machine Learning?, Four Ways to Learn, Vectors and
  Matrices, and The Line That Learns.

Every subject is open, with its own Practice mode, plus interview flashcards, XP, streaks and a job-readiness meter.

## Download (Windows)

Get `cloudlingo.exe` from the [latest release](https://github.com/Dhruvnod/cloudlingo/releases/latest) and
double-click it. Nothing gets installed. The first time, Windows may say "Windows protected your PC" because the app
isn't signed: click **More info**, then **Run anyway**.

When a newer version is released, the app shows a **Download** notice on the Learn screen. Replace the old exe with
the new one; your progress is kept.

## Run it

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

| Command             | What it does                                   |
| ------------------- | ---------------------------------------------- |
| `npm run dev`       | Start the app with live reload                 |
| `npm test`          | Run the unit and content tests                 |
| `npm run typecheck` | Check the TypeScript types                     |
| `npm run build`     | Type check, then build a static site in `dist` |

Progress is saved in your browser's local storage, so it stays on the device you use.

## Desktop app (Windows)

cloudlingo also runs as a desktop app with its own window, built with [Electron](https://www.electronjs.org).

| Command             | What it does                                                    |
| ------------------- | --------------------------------------------------------------- |
| `npm run app`       | Build the site and open it in the desktop window                |
| `npm run build:exe` | Type check, build, and package `release/cloudlingo.exe`         |

`release/cloudlingo.exe` is a single portable file: copy it anywhere and double-click it. It takes a few seconds to
open because it unpacks itself each time. Opening it again while it is running brings the existing window forward.
Press Alt to show the View menu, or use Ctrl + and Ctrl − to zoom.

The desktop app keeps its own progress (in `%APPDATA%\cloudlingo`), separate from any browser.
Rebuild the exe after changing lessons so it includes them.

## Releasing a new version

1. Bump the version: `npm version minor --no-git-tag-version` (or `patch`), and commit.
2. Tag and push: `git tag v0.3.0 && git push origin main --tags`, using the new version.
3. GitHub Actions (`.github/workflows/release.yml`) runs the tests, builds the exe on Windows, and publishes it as a
   release. Copies of the app already out there then show the update notice.

Every push to `main` also runs the tests and build (`.github/workflows/ci.yml`).

## How the desktop app is built

The window code is in `electron/main.cjs`. It serves the built site from a private `app://cloudlingo` address.
React and KaTeX are dev dependencies because Vite bundles them into `dist`, so the packaged app doesn't need its
own copy of `node_modules`.

## How it works

- **Lessons** are a list of steps: an info card, or an exercise (multiple choice, fill in the blank,
  predict the output, put in order, or an interactive line graph). A wrong answer gets a hint and a second try.
  A second miss shows the answer and repeats the question at the end of the lesson.
- **Flashcards** come from each lesson and follow a spaced-repetition schedule: 1, 3, 7, 14, then 30 days.
- **Job readiness** weights each skill by how often it appeared in 27 ML/AI Engineer postings from 20 companies
  (October 2026). Each lesson adds points to the skills it teaches.

## Project layout

```
src/
  content/       Course outline, skills and lesson content (one file per lesson)
  exercises/     One component per exercise type
  screens/       Path, lesson, review and progress screens
  components/    Plots, maths and code rendering, top and bottom bars
  lib/           Pure logic: grading, progress and scheduling, line maths, readiness
  state/         Progress context and local storage
```

## Adding a lesson

1. Write the lesson in the unit's folder under `src/content/` (`stage<N>/<unit>/` or `applied-genai/<unit>/`),
   following the existing ones.
2. Add it to the unit's `index.ts`, and the unit to its course (`src/content/course.ts` or
   `src/content/applied-genai/index.ts`).
3. Run `npm test`. The content tests check that ids are unique, every formula renders,
   every answer is valid and every graph exercise can be solved.

In TypeScript strings, write TeX backslashes twice: `'$\\hat{y}$'`.
