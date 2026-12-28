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

Résumé download: `/Avinash-Singh-Resume.pdf`

The résumé keeps its original PDF template (`src/lib/resume-template.pdf`) and is
served by `src/app/Avinash-Singh-Resume.pdf/route.ts`. Any project added to the
`projects` array in `src/lib/data.ts` that is not already in the template is appended
to the Projects section automatically in the same layout (see `src/lib/resume.ts`).

## Structure

```
src/
  app/
    Avinash-Singh-Resume.pdf/route.ts  generated résumé PDF
    globals.css      theme, layout, dashboard and component styles
    layout.tsx       metadata and fonts
    page.tsx         page composition
  components/
    navbar, hero, stats, about, skills, experience,
    projects, project-preview, education, contact, footer
  lib/
    data.ts             portfolio and résumé content
    resume.ts           appends new projects to the résumé template
    resume-template.pdf original résumé layout
    fonts/              Roboto fonts used by the template
public/
  avatar.jpg
  icon.svg
```
