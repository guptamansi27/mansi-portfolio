# Mansi Gupta Portfolio

A responsive React + Vite portfolio for Mansi Gupta, built with pure CSS, polished animations, and a mobile-first layout.

## Tech Stack

- React
- Vite
- JavaScript
- Pure CSS
- Lucide React icons

## Features

- Responsive hero, about, skills, projects, journey, and contact sections
- Mobile-friendly navbar with compact dropdown menu
- Scroll progress indicator
- Intersection Observer reveal animations
- Contact form integration through Web3Forms
- Accessible focus states and semantic structure
- Organized CSS architecture by section

## Project Structure

```text
src/
  assets/
  components/
  data/
  sections/
  styles/
```

Key style files live in `src/styles/`, including section-specific CSS such as `hero.css`, `navbar.css`, `about.css`, and `projects.css`.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Deployment

This project can be deployed to platforms such as Netlify, Vercel, or GitHub Pages. Use `npm run build` and deploy the generated `dist/` folder.

## Contact Form

The contact form uses Web3Forms with the configured access key inside `src/App.jsx`.
