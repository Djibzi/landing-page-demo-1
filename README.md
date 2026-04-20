# Landing Page — Lorem Ipsum

A modern, animated one-page landing site built with **React 18**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Live demo: **https://djibzi.github.io/landing-page-demo-1/**


---

## Features

- Fully responsive layout (mobile-first)
- Smooth scroll navigation with sticky header
- Animated hero with per-letter motion and floating SVG paths
- Glass-morphism cards, gradient accents, and subtle hover effects
- Services grid with Lucide icons
- Testimonials section with star ratings
- Contact form with client-side validation
- Marquee stats row
- Scroll-to-top button

## Tech Stack

| Layer          | Tool                                |
| -------------- | ----------------------------------- |
| Framework      | React 18 + TypeScript               |
| Build tool     | Vite 6                              |
| Styling        | Tailwind CSS 3                      |
| Animations     | Framer Motion                       |
| Icons          | lucide-react                        |
| Fonts          | Inter + Space Grotesk (Google Fonts)|
| Deployment     | GitHub Pages (via GitHub Actions)   |

## Getting Started

Requirements: **Node.js 20+** and **npm**.

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Type-check + production build
npm run build

# Preview the production build locally
npm run preview
```

## Project Structure

```
src/
├── components/          # UI sections and primitives
│   ├── ui/             # Reusable building blocks
│   ├── icons/          # Icon variants
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── About.tsx
│   ├── Testimonials.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── ScrollToTop.tsx
├── data/               # Static content (services, testimonials, nav)
├── hooks/              # Custom React hooks
├── lib/                # Utilities
├── types/              # Shared TypeScript types
└── main.tsx            # App entry
```

## Deployment

Every push to `main` triggers the workflow in [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which:

1. Checks out the repo
2. Installs dependencies with `npm ci`
3. Builds the site (`npm run build`)
4. Uploads the `dist/` folder as a Pages artifact
5. Deploys to GitHub Pages

The Vite `base` option is set to `/landing-page-demo-1/` so assets resolve correctly under the Pages subpath.

## Notes

All copy on this site is **Lorem Ipsum placeholder text**. This is a front-end showcase — no backend, no database, no tracking.

## License

MIT
