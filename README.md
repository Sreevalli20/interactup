# INTERACTUP — The Future Is Interactive

A cinematic, single-page digital experience for the **InteractUp Nexus National Hackathon** — "Where ambition meets opportunity. Where young minds connect. Where ideas become impact."

Built with **React 19 + TypeScript**, styled with **Tailwind CSS v4**, and bundled for production without a Vite dev server (see [Why no Vite?](#why-no-vite) below).

---

## About the Project

This repository contains the official digital experience for **InteractUp — The Future Is Interactive**, built around the **InteractUp Nexus National Hackathon**.

InteractUp is a **national youth community and leadership ecosystem in India** that helps students and young professionals find their voice, build real-world skills, and turn ideas into impact. The platform is not a single event — it is a year-round network of peer circles, workshops, field projects, and national gatherings.

### Mission

> *Where ambition meets opportunity. Where young minds connect. Where ideas become impact.*

The community is organized around **four ecosystem pillars**:

| Pillar | What it covers |
| ------ | -------------- |
| **01 — Find Your Voice** | Fluency & Weekend Sessions, The Great Debate, Theatre Group, and the 30-Second Speaker Booth |
| **02 — Build Real Craft** | Mind Nutrients, Blueprint Syndicate, Start-Up Group, and LinkedIn Personal Branding |
| **03 — Execute in the Field** | Mystery audits, stock & asset audits, Pan-India youth research, and campus activations |
| **04 — Connect Globally** | Connect Circle, InteractUp Social, InspireTalk, and InteractUp International cohorts |

### Community Initiatives (13 programs)

The site showcases the full initiative portfolio, grouped into five tracks:

- **Speaking & Expression** — Fluency & Weekend Sessions, Theatre Group
- **Leadership & Career** — InteractUp Professionals, InspireTalk, LinkedIn Personal Branding
- **Innovation & Startups** — Mind Nutrients, Blueprint Syndicate, Start-Up Group
- **Real-World Impact** — Live Projects, InteractUp Social
- **Community & Global** — Core Student Community, Connect Circle, InteractUp International

Each initiative lists its purpose, target audience, signature activities, and meeting cadence (weekly → intensive) — all editable in `src/data/interactupData.ts`.

### Live Projects

Real-world, paid-style field engagements run with corporate and institutional partners:

- **Mystery Audit** — discreet customer-experience evaluations across retail touchpoints
- **Fixed Asset Audit** — physical asset verification across distributed locations
- **Stock Audit** — coordinated inventory counting for retail/FMCG operations
- **Pan-India Market & Youth Research** — survey and interview research on youth trends
- **Campus Activation & Youth Awareness** — on-ground campaigns through student networks
- **Corporate Collaborations & Competitions** — case challenges and innovation sprints

### National Footprint

The ecosystem runs through **10 city hubs** across India — New Delhi NCR, Jaipur, Ahmedabad, Mumbai, Pune, Hyderabad, Bengaluru, Chennai, Kolkata, and Guwahati — each with a distinct regional focus (university immersion, entrepreneurship sprints, theatre circles, research labs, and more).

### Leadership

A National Core Committee steers the community (President: Megha, General Secretary: Nayna, plus core members) — names sourced from the public directory at **interactup.in**.

### Signature Experiences on the Site

- **Ecosystem Map** — an interactive SVG map plotting all 10 hubs with focus areas
- **Initiative Explorer** — filterable directory of all 13 programs with detail modals
- **Speaker Booth** — timed 30-second speaking prompts with coaching tips
- **Find Your Circle** — a matcher that recommends initiatives based on your goals
- **Streak Tiers** — a gamified progression system (First Voice → Ecosystem Steward)

---

## Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Build & Run](#build--run)
- [Why no Vite?](#why-no-vite)
- [Scripts Reference](#scripts-reference)
- [Configuration](#configuration)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

---

## Features

- **Hero section** with animated wordmark, ambient drifting gradients, and scroll cue
- **Ecosystem map** — interactive SVG/node visualization of the InteractUp network
- **Initiatives, live projects, events, and leadership** sections with reveal-on-scroll animations
- **Speaker booth / community sections** with image cards
- **Find Your Circle** interactive matcher
- **Growth tools, partnerships, media frames, and contact** sections
- **Accessible modal system** for detail views
- Dark, high-contrast "obsidian" theme with custom typography (Bricolage Grotesque, DM Sans, IBM Plex Mono)
- `prefers-reduced-motion` support — all animations disable cleanly
- Fully responsive layout with custom hairline scrollbars

---

## Tech Stack

| Layer      | Technology                                  |
| ---------- | ------------------------------------------- |
| UI         | React 19, TypeScript (strict-ish, bundler resolution) |
| Styling    | Tailwind CSS v4 (`@theme` tokens, custom variants)    |
| Icons      | lucide-react                                |
| Bundler    | esbuild (JS) + `@tailwindcss/node` (CSS)    |
| Runtime    | Plain Node.js static file server            |
| Package mgr| npm                                         |

> This project was originally scaffolded as a Vite app (see `vite.config.ts`, still present for reference). Because the host machine's Application Control policy blocks Vite's native `.node` bindings, the app is built and served with esbuild + a small static server instead. The Vite config remains valid if you run it on an unrestricted machine.

---

## Project Structure

```
.
├── index.html               # Entry HTML (fonts, meta/OG tags, #root mount)
├── package.json             # Dependencies & scripts
├── tsconfig.json            # TypeScript config (jsx: react-jsx, @/* paths)
├── vite.config.ts           # Original Vite config (reference only)
├── scripts/
│   ├── build.mjs            # Tailwind compile + esbuild bundle + asset copy
│   └── serve.mjs            # Static file server for dist/
├── src/
│   ├── main.tsx             # React entry point
│   ├── App.tsx              # Root component, section composition
│   ├── index.css            # Tailwind v4 entry (@theme tokens, keyframes)
│   ├── components/          # Navbar, Hero, sections, Modal, Reveal, etc.
│   ├── data/
│   │   └── interactupData.ts# All content + root-relative image paths
│   └── assets/images/       # Hero, event, and community photography
└── dist/                    # Build output (generated, gitignored)
```

### Conventions

- **Content lives in `src/data/interactupData.ts`.** Images are referenced as root-relative strings like `'/src/assets/images/foo.jpg'` — the build copies `src/assets` into `dist/src/assets` so these URLs keep working.
- **Animations** are defined as CSS keyframes in `index.css` and applied via utility classes (`.animate-hero-fade`, `.animate-ambient-drift`, etc.). Keep animations compositor-only (`transform`/`opacity`).
- **Path alias** `@/*` → project root is configured in `tsconfig.json` and mirrored in the esbuild `alias` option in `scripts/build.mjs`.

---

## Getting Started

**Prerequisites:** Node.js 18+ (developed on Node 24), npm.

```bash
# 1. Install dependencies
npm install

# 2. Build the site
node scripts/build.mjs

# 3. Serve it
node scripts/serve.mjs
```

Then open **http://localhost:3000**.

> `npm run dev` (Vite) will fail on machines where native `.node` binaries are blocked by policy — use the build+serve flow above.

---

## Build & Run

| Command                  | What it does                                        |
| ------------------------ | --------------------------------------------------- |
| `node scripts/build.mjs` | Scans `src/` for Tailwind candidates, compiles `index.css`, bundles `main.tsx` with esbuild, copies assets, emits `dist/` |
| `node scripts/serve.mjs` | Serves `dist/` on `http://localhost:3000` (override with `PORT=xxxx`) |
| `npm run build`          | Vite build — only works where native bindings are allowed |
| `npm run dev`            | Vite dev server — same caveat                       |
| `npm run lint`           | `tsc --noEmit` typecheck                            |

The build is fast (~300 ms) and fully reproducible — safe to run on every change.

---

## Why no Vite?

Vite 8 uses **rolldown**, and Vite 7 uses **rollup** — both ship platform-native `.node` addons. This machine's **Application Control policy (WDAC/AppLocker)** blocks loading those binaries:

```
Error: An Application Control policy has blocked this file.
\\?\...\node_modules\@rolldown\binding-win32-x64-msvc\rolldown-binding.win32-x64-msvc.node
```

Notably, other native modules (e.g. `@tailwindcss/oxide`) load fine, so the policy appears selective. Rather than fight it, the app uses tools that don't need blocked bindings:

- **esbuild** ships a standalone `.exe` — allowed
- **`@tailwindcss/node`** compiles CSS in pure JS orchestration over the allowed oxide binary
- **`scripts/serve.mjs`** replaces `vite preview` with ~50 lines of `node:http`

Trade-off: no HMR or dev server — edit → `node scripts/build.mjs` → refresh. For a content-driven marketing page this is negligible.

---

## Scripts Reference

### `scripts/build.mjs`

1. **Candidate scan** — `@tailwindcss/oxide`'s `Scanner` walks `src/**/*.{tsx,ts,jsx,js,html}` and `index.html`, returning every Tailwind candidate (1855 found at time of writing).
2. **CSS compile** — `@tailwindcss/node`'s `compile()` processes `@import "tailwindcss"`, `@custom-variant`, and the `@theme` token block, then `build(candidates)` emits only the used utilities → `dist/assets/index.css`.
3. **JS bundle** — esbuild bundles `src/main.tsx` (React 19, automatic JSX runtime, `format: 'esm'`), with `.css` imports emptied since CSS is handled separately.
4. **Asset copy** — `src/assets` → `dist/src/assets` preserves the root-relative image URLs used in `interactupData.ts`.
5. **HTML rewrite** — swaps `/src/main.tsx` for `/assets/index.js` + `/assets/index.css`.

### `scripts/serve.mjs`

Static server with SPA fallback (unknown paths → `index.html`), correct MIME types for web assets/fonts, and path-traversal protection. Listens on `PORT` env var or `3000`.

---

## Configuration

- **Fonts** are loaded from Google Fonts in `index.html` (Bricolage Grotesque, DM Sans, IBM Plex Mono).
- **Theme tokens** (colors, fonts) live in the `@theme` block of `src/index.css` — change `--color-electric-violet` etc. to re-skin the site.
- **Content** — all sections, events, speakers, and projects are data-driven from `src/data/interactupData.ts`.
- **Environment** — this build needs **no API keys**. The original AI Studio scaffold expected `GEMINI_API_KEY`, but no Gemini calls exist in `src/`.

---

## Deployment

`dist/` is a plain static bundle — deploy it to any static host:

- **Netlify / Vercel / Cloudflare Pages** — point the publish directory at `dist`, no build command needed (or set build command to `node scripts/build.mjs`).
- **Any web server / CDN** — upload `dist/` contents as-is.
- **Node hosting** — `node scripts/serve.mjs` with `PORT` set by the platform.

Ensure SPA fallback rewrites are enabled if you use client-side routing in the future (the built-in server already does this).

---

## Troubleshooting

| Symptom | Fix |
| ------- | --- |
| `Cannot find native binding` / `Application Control policy has blocked this file` when running `npm run dev` | Expected on this machine — use `node scripts/build.mjs && node scripts/serve.mjs` instead |
| `ERESOLVE could not resolve` on `npm install` | `esbuild` was bumped to `^0.28.0` to satisfy Vite 8's peer range — keep it there |
| Page loads unstyled | Re-run `node scripts/build.mjs`; confirm `dist/assets/index.css` exists (~75 KB) |
| Images 404 | Confirm `dist/src/assets/images/` exists — it's copied by the build script |
| Port 3000 in use | `PORT=3001 node scripts/serve.mjs` |
| Type errors | `npm run lint` (uses the project `tsconfig.json`) |

---

## License

Part of the InteractUp Nexus initiative. All rights reserved.
