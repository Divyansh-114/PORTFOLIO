# Divyansh Saini · AI and Data Science Portfolio

Personal portfolio for Divyansh Saini, a Computer Science undergraduate specializing in Data Science at PSIT Kanpur. It presents seven project case studies, industrial data science experience, coding activity and academic achievements.

[Live portfolio](https://divyansh-saini-portfolio.vercel.app/) · [Résumé preview and download](https://divyansh-saini-portfolio.vercel.app/resume)

Divyansh's work focuses on computer vision, image classification and deploying machine learning applications. [GitHub](https://github.com/Divyansh-114) · [LinkedIn](https://www.linkedin.com/in/divyansh-saini-rocks/) · [LeetCode](https://leetcode.com/u/DSaini_AlgoX/)

![Portfolio homepage](docs/portfolio-preview.webp)

## Features

- Project catalog with category filters and individual case studies.
- Dark and light themes, keyboard command palette, and responsive navigation.
- Résumé preview and PDF download, plus editable source and a regeneration script.
- GitHub activity, optional LeetCode statistics, and direct contact with an optional email form.
- Prerendered HTML with page metadata, a sitemap, and structured data.

The frontend uses React, TypeScript, Vite, Tailwind CSS, and React Router. Vercel Functions serve the activity and contact endpoints. The résumé is generated with Python and ReportLab.

## Architecture

```mermaid
flowchart LR
    Data[Typed portfolio data] --> Views[React routes and components]
    Views --> Static[Prerendered Vite pages]
    Browser[Browser] --> Static
    Browser --> Functions[Vercel API handlers]
    Functions --> Activity[GitHub and optional LeetCode provider]
    Functions --> Contact[Optional email and rate-limit services]
```

## Run locally

Use Node.js 22.12 through 25. Vercel builds with Node.js 24.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5173. The Vite development server serves the three portfolio API handlers locally. The pages and contact email link work with an empty environment. Copy `.env.example` to `.env.local` only when configuring integrations.

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

Production assets are generated in `dist/`. The build prerenders every public route and a custom 404 page. The browser loads only the current route and the command palette and charts load on demand.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/data/` | Editable profile, projects, skills, experience, achievements, certificates and education |
| `src/pages/`, `src/sections/`, `src/components/` | Route views, homepage sections and shared UI |
| `api/`, `server/` | Vercel endpoints and server-only HTTP utilities |
| `public/` | Monogram favicon, social preview and folders for owner-supplied media |
| `documents/resume/` | Editable résumé content, generation script and PDF verifier |
| `scripts/prerender.mjs` | Static HTML, route metadata and domain-aware sitemap generation |

Edit `src/data/` to update projects or profile information. Edit `documents/resume/content.json` to update the résumé and regenerate the public PDF. [Project and résumé maintenance](PROJECT_SETUP.md) · [Vercel deployment and environment variables](DEPLOYMENT.md) · [Testing report](TESTING_REPORT.md)

## Implementation references

- Build and styling. [Vite](https://vite.dev/guide/) and [Tailwind CSS for Vite](https://tailwindcss.com/docs/installation/using-vite).
- Interface motion. [Motion for React](https://motion.dev/docs/react-installation), [Aceternity UI Spotlight](https://ui.aceternity.com/components/spotlight), and [Magic UI Border Beam](https://magicui.design/docs/components/border-beam).
- Hosting. [Vercel Node.js functions](https://vercel.com/docs/functions/runtimes/node-js) and [Vercel project configuration](https://vercel.com/docs/project-configuration/vercel-json).
