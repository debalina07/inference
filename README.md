# Inference — Computer &amp; AI Classes (Class 6–12)

A modern, responsive marketing site for **Inference**, built with React + Vite and
custom CSS. Mobile-first, accessible, and ready to deploy to **GitHub Pages**.

## What's inside

- **Home** — hero, animated stats, "why choose us", the Class 6→12 learning path, how it works, testimonials carousel, FAQ, and a call to action.
- **Classes** — full CBSE-aligned curriculum grouped into Foundation / Intermediate / Advanced.
- **Contact** — real, validated enquiry form (with a free-demo panel and full contact details).

Highlights: inline SVG icons (no emoji, no icon library), scroll-reveal + count-up
animations that respect `prefers-reduced-motion`, a responsive drawer nav, JSON-LD
SEO, and an image system that shows branded placeholders until you add real photos.

## Run locally

```bash
npm install
npm run dev      # start the dev server (prints a local URL)
npm run build    # production build → dist/
npm run preview  # preview the production build
```

Requires Node 18+.

## Add your images

Put photos in `public/images/` using the exact filenames listed in
`public/images/README.md`. Missing images fall back to placeholders automatically,
so the site always looks complete.

## Make the contact form collect submissions (optional)

By default the form opens the visitor's email app with a pre-filled draft — no setup
needed. To capture submissions automatically, create a free endpoint (e.g. Formspree
or Getform) and paste it into `FORM_ENDPOINT` at the top of `src/pages/Contact.jsx`.

## Deploy to GitHub Pages

**Automatic (recommended).** This repo includes a workflow at
`.github/workflows/deploy.yml`.

1. Push the project to a GitHub repository (branch `main`).
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` builds and publishes automatically.

The build uses `base: './'` (relative paths) plus `HashRouter`, so it works on both
`username.github.io` and `username.github.io/repo-name` **with no extra config**, and
page refreshes never 404.

**Manual alternative.** Run `npm run build` and publish the `dist/` folder (e.g. with
the `gh-pages` package or by pushing `dist` to a `gh-pages` branch).

## Tech

React 18 · React Router 6 (HashRouter) · Vite 5 · custom CSS design system.
Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (labels).
