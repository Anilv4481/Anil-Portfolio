# Anil Harijan — Full-Stack Developer Portfolio

A cinematic, streaming-inspired portfolio for **Harijan Anil Jiyalal** — Full-Stack Developer specialising in **MERN · Next.js · Laravel · AI Integration**.
Every section is an episode, every project is an Original.

> A personal portfolio with a cinematic streaming-platform aesthetic. Not affiliated with any streaming service.

---

## Quick start

Requires **Node.js 18+** and **npm** (or pnpm / yarn).

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

**Production build:**

```bash
npm run build
npm run preview
```

The static output is written to `dist/` and can be deployed to Vercel, Netlify, GitHub Pages, or any static host.

---

## Updating content

**All content lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).** Every component reads from it — change it here and the whole site follows.

| To change… | Key to edit in `portfolio.ts` |
|---|---|
| Name, intro, email, LinkedIn, GitHub | `profile` |
| Role & tagline | `profile.role`, `profile.tagline` |
| A project (or add a new one) | `projects` — appears in Originals, the modal, resume sheet, and counts |
| Achievements / certifications | `achievements`, `certifications` |
| Skills and their evidence notes | `skillCategories`, `skillEvidence` |
| Journey seasons & episodes | `seasons` |
| Top Picks row | `topPicks` |
| Intro highlight reel slides | `introSlides` |
| Profile view order (Recruiter / Developer / Creative) | `viewerProfiles` |

**Resume PDF:** replace `public/assets/Anil_Harijan_Resume.pdf`.

**Portrait photos:** place your high-res photo as `pic1.jpeg` and the background-removed cutout as `pic.png` (same framing), then run:

```bash
npm run images
```

This rebuilds the responsive WebP portraits (`portrait-420/720/1100.webp`) and the social share image (`og-image.jpg`) in `public/assets/`.

---

## Project structure

```
src/
  data/portfolio.ts        ← single source of truth for all content
  App.tsx                  ← mounts Portfolio directly (no splash screen)
  index.css                ← Tailwind v4 theme + global styles
  components/
    Navbar                 ← hide-on-scroll nav, profile switcher, mobile menu
    Hero                   ← billboard: parallax portrait, particles, light streaks, floating chips
    ContinueWatching       ← section cards with real "watched" progress bars
    About                  ← intro / education / facts grid
    Seasons / EpisodeCard  ← journey as seasons and episodes
    Originals / ProjectCard← pinned horizontal scroll (desktop) + swipe rail (touch)
    ProjectModal           ← full-screen project overlay with shared-element transition
    TopPicks               ← Top 10-style highlight row
    Skills                 ← skill categories; each card shows where the skill appears
    Achievements           ← award-poster cards + certification rail (links to credentials)
    ResumeViewer/Modal     ← designed resume sheet, inline PDF viewer, download
    FinalCTA               ← contact links + back-to-top
    CustomCursor, fx.tsx   ← cursor states, magnetic buttons, 3D tilt, text reveals, particles
  hooks/                   ← Lenis smooth scroll, scroll lock, media queries, watch progress
scripts/
  build-images.mjs         ← portrait + OG image pipeline (sharp)
public/
  assets/                  ← portrait WebPs, og-image.jpg, resume PDF
  favicon.svg              ← "A" mark in electric blue
```

**Stack:** React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion 11, Lenis.

---

## Accessibility & performance

- `prefers-reduced-motion` respected — smooth scroll, custom cursor, tilt, particles, grain, and pinned scroll all turn off; opening jumps to its final frame.
- Hover effects only run on devices with a precise pointer. Touch devices use tap interactions and native swipe rails.
- Custom cursor appears only with a mouse or trackpad.
- Project and resume overlays close with **Esc**.
- Portraits are responsive WebP files (25–90 KB). Overlays are code-split; particles pause when off-screen.

---

## Keyboard shortcuts

| Context | Key |
|---|---|
| Project / resume overlay | `Esc` — close |
| Intro highlight reel | `Space` — pause/resume · `←` `→` — previous/next · `Esc` — close |

---

## Deployment

The build output (`dist/`) is a fully static site — no server required.

| Platform | Notes |
|---|---|
| **Vercel** | Connect the repo; Vite preset is auto-detected |
| **Netlify** | Build command: `npm run build` · Publish dir: `dist` |
| **GitHub Pages** | Use the `gh-pages` package or a GitHub Actions workflow targeting `dist/` |

---

## License

Personal portfolio — source shared for reference. Please do not redistribute as your own work.
© Harijan Anil Jiyalal
