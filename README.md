# Muhammed Lawal Idris — Personal Portfolio

A modern, responsive personal portfolio for Muhammed Lawal Idris, Computer Engineering student and technology enthusiast.

Built as a static site with React, TypeScript, Vite, Tailwind CSS, Motion, and Lucide icons.

## Features

- Clean editorial portfolio layout with light theme by default and optional dark mode
- Sticky navigation, scroll progress, smooth scrolling, and back-to-top control
- Content-driven sections for projects, skills, education, interests, learning, FAQs, and more
- Expandable project cards plus dedicated project detail pages
- Accessible FAQ accordion and keyboard-friendly interactive controls
- Contact pathways for projects, learning, and professional connections
- SEO metadata, sitemap, robots.txt, and SPA routing support for Netlify/Vercel

## Getting started

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Updating content

Most portfolio content lives in `src/data/`:

| File | Purpose |
| --- | --- |
| `site.ts` | Site metadata and navigation |
| `contact.ts` | Email, WhatsApp, GitHub, LinkedIn, Formspree endpoint |
| `projects.ts` | Featured projects and detail-page content |
| `skills.ts` | Technical skills |
| `expertise.ts` | Expertise areas |
| `education.ts` | Academic background |
| `experience.ts` | Tutoring and professional development |
| `interests.ts` | Exploration areas |
| `learning.ts` | Learning milestones |
| `tools.ts` | Tools and technologies |
| `articles.ts` | Planned writing topics |
| `faqs.ts` | FAQ content |
| `principles.ts` | Working principles, value props, CV availability |

### Contact details

Replace the placeholders in `src/data/contact.ts` with real details before publishing.

### Contact form

The form only submits when a Formspree endpoint is configured:

1. Create a form at [Formspree](https://formspree.io/)
2. Copy `.env.example` to `.env`
3. Set `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-id`

If no endpoint is set, the site shows email/WhatsApp alternatives instead of a fake submit action.

### CV download

1. Place your PDF at `public/cv/Muhammed-Lawal-Idris-CV.pdf`
2. Set `cvInfo.available` to `true` in `src/data/principles.ts`

### Project images

Add images under `public/images/projects/` and reference them from `src/data/projects.ts`.

## Deployment

### Vercel

1. Push this repository to GitHub
2. Import the repository in Vercel
3. Framework preset: Vite
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add `VITE_FORMSPREE_ENDPOINT` if needed

`vercel.json` already rewrites routes to `index.html` for SPA navigation.

### Netlify

1. Push this repository to GitHub
2. Create a new Netlify site from the repository
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add `VITE_FORMSPREE_ENDPOINT` if needed

`public/_redirects` handles SPA routing on Netlify.

### Production check

```bash
npm run build
npm run preview
```

Confirm navigation, project pages, theme toggle, contact links, and mobile layout before going live.

## Confidentiality

This public portfolio intentionally excludes confidential company or client projects. Do not add private client work, internal product names, or non-public materials to the content files or public assets.

## License

Personal portfolio project for Muhammed Lawal Idris.
