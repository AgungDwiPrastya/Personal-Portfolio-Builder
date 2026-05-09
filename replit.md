# Agung Dwi Prastyo — Portfolio

A premium personal portfolio website for Agung Dwi Prastyo — a cinematic dark-mode single-page app showcasing his hybrid skills across web development, program analysis, and graphic design.

## Run & Operate

- `pnpm --filter @workspace/portfolio run dev` — run the portfolio (port auto-assigned)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS v4
- Animations: Framer Motion
- Icons: Lucide React + react-icons/si
- Fonts: Outfit (sans) + Space Mono (mono) via Google Fonts
- API: Express 5 (shared api-server)
- DB: PostgreSQL + Drizzle ORM (not used by portfolio)

## Where things live

- Portfolio source: `artifacts/portfolio/src/`
  - `pages/Home.tsx` — page orchestrator with loading animation
  - `components/Navbar.tsx` — sticky glass navbar with mobile menu
  - `components/Hero.tsx` — cinematic hero with parallax
  - `components/About.tsx` — storytelling timeline section
  - `components/Skills.tsx` — 3-category skill cards with animated progress bars
  - `components/Experience.tsx` — alternating vertical timeline
  - `components/Certifications.tsx` — lift-on-hover cert cards
  - `components/Contact.tsx` — 4-column contact link cards
  - `components/Footer.tsx` — branded footer with social links
  - `index.css` — full dark theme (deep navy/black + electric blue palette)

## Architecture decisions

- Presentation-first: no backend needed — all content is static data inside components
- Dark mode forced on mount via `document.documentElement.classList.add("dark")` in App.tsx
- Google Fonts import is placed as the very first line in index.css (required by PostCSS)
- `SiLinkedin` does not exist in react-icons@5 — use `Linkedin` from lucide-react instead
- Loading animation uses AnimatePresence + setTimeout(800ms) for a cinematic intro

## Product

A full premium personal portfolio with: cinematic hero, storytelling about section, interactive skill cards with animated progress bars, alternating experience timeline, glassmorphism certification cards, and a contact section — all with Framer Motion scroll-triggered animations.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- `react-icons@5` does not export `SiLinkedin` — use `Linkedin` from `lucide-react`
- Google Fonts `@import url(...)` must be the FIRST line of index.css — before `@import "tailwindcss"`
- Do not run `pnpm dev` at workspace root — use `restart_workflow` instead

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
