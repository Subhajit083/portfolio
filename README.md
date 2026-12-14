# Developer Portfolio

A minimalist editorial software engineer portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Features

- **Editorial Design System**: Alabaster & ink light/dark palettes with `Instrument Serif`, `Plus Jakarta Sans`, and `JetBrains Mono` loaded via `next/font/google` and a zero-flicker theme toggle.
- **Single-File Content Customization**: Edit `src/data/portfolio.ts` to update your bio, projects, case studies, work experience, education, skills, and social links.
- **Interactive Project Showcase**: Category filtering (`All`, `Full-Stack`, `Systems`, `AI / Tooling`) and an accessible Case Study modal for each project.
- **Working Contact Flow**: One-click email copy + validated contact form backed by `POST /api/contact`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Check

```bash
npm run lint
npm run build
```