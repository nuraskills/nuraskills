# nuraskills — Engineer the next.

A premium, static technology learning platform built with React, TypeScript, Vite, React Router (HashRouter), Framer Motion, and Lucide React. Designed for GitHub Pages: no backend, database, authentication, or paid API dependencies.

## Features
- Six structured learning paths: AI, Machine Learning, Kubernetes & DevOps, Cloud, Git & GitHub, and Linux.
- Dedicated technology pages, three-stage roadmaps, and topic detail guides.
- 22 hands-on project briefs with stacks, outcomes, and suggested build steps.
- Locally defined resource library with search and category/technology filters.
- Global search (`⌘K` / `Ctrl+K`), responsive navigation, dark/light theme, and 404 page.
- Hash-based routing for static hosting and refresh-safe deep links.
- Reduced-motion support, semantic landmarks, keyboard-friendly controls, and responsive layouts.

## Technology stack
React 18 · TypeScript · Vite · React Router · Framer Motion · Lucide React · CSS design system.

## Prerequisites
- Node.js 20+ (Node.js 22 recommended)
- npm 10+

## Install and run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build and preview
```bash
npm run build
npm run preview
```
The production site is generated in `dist/`.

## GitHub repository setup
1. Create a repository on GitHub (for example, `nuraskills`).
2. Add this project to the repository and push the `main` branch.
3. The workflow in `.github/workflows/deploy.yml` builds and deploys the site whenever `main` is updated.
4. In repository Settings → Pages, set the build and deployment source to **GitHub Actions**.
5. After the workflow succeeds, open the Pages URL shown in the deployment job.

The Vite base path is configured from `GITHUB_REPOSITORY` in the workflow. Project repositories deploy beneath `/<repository-name>/`; a `username.github.io` repository uses the root path. Local development uses `/`.

## Customization
- Global styling, responsive breakpoints, themes, and motion preferences: `src/styles.css`.
- Navigation, shared layout, page routing, search, and page components: `src/App.tsx`.
- Technology curricula, projects, and resources: `src/data/content.ts`.
- Document title, SEO description, and social metadata: `index.html`.
- GitHub Pages workflow: `.github/workflows/deploy.yml`.

## Add a technology or learning module
Add a `Tech` entry to the `technologies` array in `src/data/content.ts`. Provide a unique `id`, display name, description, level, icon, accent color, tag, and ordered `modules` array. The path, roadmap, topic pages, navigation links, and search index are generated from this local data. Add corresponding projects and official resources to the `projects` and `resources` arrays when available.

## Add projects and resources
Add project records to `projects` using the `Project` shape (unique id, title, description, technology id, difficulty, stack, outcome, suggested steps, and documentation URL). Add resource records to `resources` with a verified URL, description, category, and technology id. Keep links focused on official or reputable learning sources.

## Progress and privacy
The site does not claim to save course completion or learning progress. The theme preference is stored locally in the browser's `localStorage`; no account or remote tracking is used by this project.

## GitHub Pages deployment notes
- Routing uses `HashRouter`, so deep links work on static hosting without server rewrite rules.
- Vite's `base` is set for the repository path during CI builds.
- The GitHub Actions workflow uses the official Pages artifact and deploy actions, with least-privilege permissions and concurrency control.

## License
Choose and add a license before distributing this project publicly.
