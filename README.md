# Pokédex

A polished, animated Pokédex — browse, search, and favorite Pokémon and berries, built entirely on the public [PokéAPI](https://pokeapi.co).

**[Live demo →](https://azagatti.github.io/pokedex-s5hi-sonnetadv/)**

[![CI/CD](https://github.com/AZagatti/pokedex-s5hi-sonnetadv/actions/workflows/deploy.yml/badge.svg?branch=pokedex-build-off-rshas1)](https://github.com/AZagatti/pokedex-s5hi-sonnetadv/actions/workflows/deploy.yml) ![Svelte 5](https://img.shields.io/badge/Svelte-5-ff3e00?logo=svelte&logoColor=white) ![SvelteKit](https://img.shields.io/badge/SvelteKit-2-ff3e00?logo=svelte&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white) ![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white) ![Vitest](https://img.shields.io/badge/tested_with-Vitest-6e9f18?logo=vitest&logoColor=white) ![Playwright](https://img.shields.io/badge/e2e-Playwright-2ead33?logo=playwright&logoColor=white)

> **A note on this branch.** This repository's `main` branch currently holds a different, independently-built implementation of this same spec (a separate concurrent session — see [`NOTES.md`](./NOTES.md) for the full story). This branch, `pokedex-build-off-rshas1`, is the complete build: all four pages, full test suite, CI/CD, and the live deployment linked above. It hasn't been merged into `main` since the two implementations are structurally incompatible; that's a call left for a human reviewer.

## Screenshots

| List | Pokémon detail |
| --- | --- |
| ![Pokédex list](docs/screenshots/list-dark.png) | ![Pokémon detail](docs/screenshots/pokemon-detail.png) |

| Berries | Light theme |
| --- | --- |
| ![Berries list](docs/screenshots/berries-list.png) | ![List, light theme](docs/screenshots/list-light.png) |

| Favorites | 404 page |
| --- | --- |
| ![Favorites](docs/screenshots/favorites.png) | ![404 page](docs/screenshots/error-404.png) |

<details>
<summary>Berry detail</summary>

![Berry detail](docs/screenshots/berry-detail.png)

</details>

## Features

- **Pokédex list** — responsive card grid with infinite scroll (IntersectionObserver, 30/page), skeleton loaders, and hover/tap micro-animations.
- **Search & filters** — debounced name search (250ms), generation filter (Gen I–IX), multi-select type filter (all 18 types), sort by dex number or base-stat total, and a one-click "clear filters" control.
- **Pokémon detail** — official artwork with an animated entrance, type badges, height/weight, animated base-stat bars, abilities (with hidden-ability tag), example moves, a full evolution chain (including branching families like Eevee), a front/back/shiny sprite switcher, and a play-cry audio button.
- **Berries** — a list and detail page for every berry, with firmness, flavor potencies, growth time, and size.
- **Favorites** — heart any Pokémon from a card or its detail page; favorites persist to `localStorage` and show up on a dedicated `/favorites` page.
- **Global** — dark/light theme toggle (persisted, flash-free), responsive header/nav, a real 404 page, and loading/error states throughout.
- **Accessibility & performance** — every page scores **100/100/100/100** (Accessibility / Best Practices / SEO / Agentic Browsing) on Lighthouse, with 0 Cumulative Layout Shift and sub-500ms LCP.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | [SvelteKit](https://svelte.dev/docs/kit) (Svelte 5, runes mode) + TypeScript (strict) |
| Adapter | `@sveltejs/adapter-static` — SPA mode with a `404.html` fallback for GitHub Pages |
| Styling | Tailwind CSS v4 for layout/utilities, hand-written CSS for motion and design tokens |
| Icons | [lucide-svelte](https://lucide.dev) |
| Data fetching | Native `fetch` in SvelteKit `load` functions + a small in-memory `Map` cache keyed by URL |
| Validation | [zod](https://zod.dev) — a schema per PokeAPI shape consumed, parsed on every response |
| State | Svelte 5 runes + two small class-based stores (theme, favorites), persisted to `localStorage` |
| Testing | [Vitest](https://vitest.dev) (unit) + [Playwright](https://playwright.dev) (e2e) |
| Lint/format | [ultracite](https://github.com/haydenbleasel/ultracite) wiring [oxlint](https://oxc.rs/docs/guide/usage/linter.html) + oxfmt |
| Git hooks | [lefthook](https://github.com/evilmartians/lefthook) — lint/format/typecheck on pre-commit, full test suite on pre-push |
| CI/CD | GitHub Actions — lint → typecheck → unit tests → e2e tests → build → deploy to GitHub Pages |

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the data flow, caching strategy, and route structure, and [`docs/DECISIONS.md`](docs/DECISIONS.md) for why each pinned choice was made.

## Running locally

```sh
npm install
npm run dev          # start the dev server
npm run build         # production build (static site, output in build/)
npm run preview       # preview the production build

npm run lint           # oxlint
npm run format:check   # oxfmt --check
npm run check          # svelte-check / tsc
npm run test:unit      # vitest
npm run test:e2e       # playwright (builds + previews automatically)
npm run test           # unit + e2e
```

`lefthook install` runs automatically via the `prepare` script after `npm install`, wiring up pre-commit (lint/format/typecheck) and pre-push (full test suite) hooks.

## Data source

All data is fetched live from the public [PokéAPI](https://pokeapi.co/api/v2) — no API key, no backend of our own.
