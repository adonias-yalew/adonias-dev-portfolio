# Adonias Yalew — Developer Gazette

A personal portfolio for Adonias Yalew, presented as an editorial field guide to selected software projects, engineering practice, skills, and credentials.

## Featured projects

1. Scholar Academy — School Academic Management System
2. Haymanote Multi-Faith Platform
3. Clinic Booking System
4. Mela Job Finder
5. Developer Gazette
6. Addis Tesfa Mental Health Platform
7. Tourism Booking System

Each project has a case study with its problem, approach, technical details, outcomes, and next steps.

## Built with

- React 19 and TypeScript
- Vite
- Tailwind CSS 4 and custom CSS
- React Router
- Lucide and React Icons

## Getting started

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run build:dev` | Create a development-mode build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run format` | Format project files with Prettier |

## Project structure

```text
public/                  Images, resume, and other static assets
src/components/          Shared interface components
src/lib/projects.ts      Project descriptions and case-study data
src/routes/index.tsx     Portfolio homepage
src/routes/projects.$projectId.tsx
                         Project case-study page
src/styles.css           Global styles and responsive layouts
```

Project screenshots and the downloadable resume are served from `public/`.
