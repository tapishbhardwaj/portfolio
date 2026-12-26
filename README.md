# Tapish Bhardwaj — Personal Portfolio

A classic-minimal, dark-editorial personal portfolio built with **React 19**, **TypeScript**, **Redux Toolkit**, **Vite**, and custom CSS.

## Quick Start

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build production bundle into dist/
npm run preview  # Preview the production build locally
```

## Replacing Placeholders & Personalizing

1. **Profile Portrait**
   - Save your professional headshot to `public/images/profile.jpg`.
   - Open `src/data/profile.ts` and uncomment:
     ```ts
     portraitUrl: '/images/profile.jpg',
     ```

2. **Project Screenshots** *(optional — cards already include faithful miniature UI previews)*
   - Place screenshots in `public/images/projects/`.
   - Open `src/data/projects.ts` and uncomment the `image` line on any project entry.

3. **Resume PDF**
   - Already wired to `public/resume.pdf` (copied from `Tapish_Bhardwaj_Resume.pdf`).
   - Replace `public/resume.pdf` whenever you update your resume.

4. **Silent Contact Form Delivery (Formspree)** *(optional)*
   - By default, validated form submissions open a pre-filled `mailto:` draft in the visitor's email client or let them copy the message in one click.
   - To send submissions silently without leaving the site, copy `.env.example` to `.env` and add your Formspree endpoint:
     ```env
     VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/yourFormId
     ```
   - Restart `npm run dev` or rebuild with `npm run build`.

## Architecture

- `src/redux/` — Redux Toolkit store with `themeSlice` (persisted dark/light mode) and `projectSlice` (category filter, search query, and Quick View modal state).
- `src/data/` — Structured personal info, verified project links, skills, education timeline, and certificates.
- `src/components/` — Reusable UI primitives (`Navbar`, `Footer`, `ProjectCard`, `ProjectPreview`, `ProjectModal`, `TechMarquee`, `BackToTop`, `Reveal`).
- `src/sections/` — Single-page sections (`Hero`, `About`, `Skills`, `Projects`, `Experience`, `Education`, `Certifications`, `Achievements`, `Contact`).
- `src/styles/` — Design tokens (`tokens.css`), typography & accessibility base (`global.css`), motion & reduced-motion rules (`animations.css`), components, and section layouts.
