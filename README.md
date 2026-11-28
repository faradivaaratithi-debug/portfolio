# Faradiva Haque Tithi — Portfolio

My portfolio as a UI designer and frontend developer, built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS 4**, in a sky blue and lavender theme with light and dark modes.

**Live site:** https://faradiva-haque-tithi-portfolio.vercel.app

## Sections

- **Hero:** introduction and quick facts
- **About:** a short bio and project stats
- **How I design:** four UI design principles, each with a real example
- **Skills:** grouped by UI design, frontend, backend, auth & DevOps, and machine learning
- **Projects:** DevInk, StudyFlow, my Canva portfolio, a mango leaf disease CNN, and a PHP MVC web app
- **Experience & achievements:** BNCC, Campus Ambassador, publication, robot project and prizes
- **Education:** B.Sc. in CSE at AIUB, HSC and SSC
- **Contact:** email, GitHub, LinkedIn and CV

## Editing the content

All text lives in [`src/data/portfolio.ts`](src/data/portfolio.ts). You don't need to touch any components.

- **Add a project:** add an object to the `projects` array.
- **Show LinkedIn:** paste your profile URL into `linkedin`.
- **Add your CV:** save it as `public/cv.pdf` and set `cv: "/cv.pdf"`. The "Download CV" buttons then appear automatically.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```

## Deploy

The site is deployed on Vercel. Every push to `main` deploys automatically.
