# Avinash Singh — Data Analyst Portfolio

A responsive data analyst portfolio built with Next.js, Tailwind CSS and GSAP. Content is based on Avinash Singh's data analyst résumé.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

Set `NEXT_PUBLIC_SITE_URL` to the deployed domain so canonical URLs and social
preview images resolve correctly (see `.env.example`).

## Stack

- Next.js (App Router, TypeScript)
- Tailwind CSS v4
- GSAP + ScrollTrigger
- lucide-react icons
- Local variable fonts (Inter, Space Grotesk, JetBrains Mono)

## Content

All résumé content lives in `src/lib/data.ts`:

- profile and contact details
- skills
- experience
- projects and GitHub links
- education
- certification

Résumé download: `public/Avinash-Singh-Resume.pdf`

## Structure

```
src/
  app/
    globals.css      theme, layout, dashboard and component styles
    layout.tsx       metadata and fonts
    page.tsx         page composition
  components/
    navbar, hero, stats, about, skills, experience,
    projects, project-preview, education, contact, footer
  lib/
    data.ts          résumé content
public/
  avatar.jpg
  icon.svg
  Avinash-Singh-Resume.pdf
```
