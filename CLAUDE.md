# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site (Vue 3 + Vite + Tailwind CSS v4), served at johannesschweig.de via GitHub Pages. It is a static single-page app with no backend. There is no global state management.

## Commands

```bash
npm i              # install (CI uses npm ci, Node 20)
npm run dev        # dev server on localhost:5173 (also configured in .claude/launch.json as "dev")
npm run build      # production build to dist/ (not tracked in git)
npm run preview    # serve the built dist/
```

There is no linter configured.

### Tests

```bash
npm run test:unit                          # vitest in watch mode
npx vitest run                             # single run
npx vitest run tests/unit/utils.spec.js    # one file
npx vitest run -t "404"                    # tests matching a name
```

Specs live in `tests/unit/` (jsdom, vitest globals enabled). `vitest.config.js` merges `vite.config.js`, so the `@` alias and the Vue/SVG plugins apply. `utils.spec.js` guards the project registry: required props, a router entry per project, and an existing asset file per `image.src`. Components that use `<router-link>` need `global: { stubs: { 'router-link': RouterLinkStub } }` when mounted.

## Architecture

- **Routing** (`src/router/index.js`): every route is lazy-loaded. Routes are `/`, `/about`, `/legal`, one per project (`/pms`, `/proptech`, `/scenariomanager`), and a catch-all 404. Navigation always scrolls to top.
- **Projects are defined in two places that must be kept in sync.** Adding a case study means:
  1. a new entry in `projData` in `src/utils/projects.js` (route, image, name, slogan, clients, task, industry, date),
  2. a route in `src/router/index.js` pointing at a new component in `src/components/projects/`.

  `projData` drives the landing-page cards (`Projects.vue` → `ProjectPreview.vue`), the project header (`getProjectNameFromRoute` in `src/utils/index.js`) and the header's highlighted state (`projectRoutes`). Setting `active: false` on an entry hides its card from the landing page but leaves the route reachable (`ScenarioManager` does this).
- **Project pages** are hand-written Vue components. They share `ProjectHeader`, `StyledImage` and the `responsive` / `content-heading1` / `link` classes. Content is inline in the templates, not in a CMS or markdown.
- **Assets**: images and videos live in `src/assets/<project>/` and are referenced by a path relative to `src/assets` through `buildURL()` (`src/utils/index.js`), not by direct `import`. A new asset therefore needs the folder-relative path, for example `buildURL("pms/hero.webp")`. SVGs can be imported as components via `vite-svg-loader`. Fonts (Inter) are in `public/fonts` and declared in `src/styles.css`.
- **Styling**: Tailwind v4 through `@tailwindcss/vite`. Theme tokens (`blue-*`, `dark-*`, etc.) are defined in the `@theme` block of `src/styles.css`. There is no `tailwind.config.js`. Components use the Options API (`export default {}`), not `<script setup>`.
- `@` aliases `src/`.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`. It builds, copies `dist/index.html` to `dist/404.html` (SPA fallback for GitHub Pages deep links), writes the `CNAME`, deploys via native Pages deployment, and mirrors to Surge (needs the `SURGE_DOMAIN` and `SURGE_TOKEN` secrets). There is no `gh-pages` branch. `dist/` must stay untracked.

## Notes

- `TODO.md` doubles as a manual changelog (version headings, newest first) alongside the open TODO list.
- Copy is written from a B2B / product-management positioning (Product Owner, B2B SaaS, PropTech, HealthTech). Keep new content consistent with that.
