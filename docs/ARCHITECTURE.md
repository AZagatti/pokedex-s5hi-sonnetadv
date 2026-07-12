# Architecture

## Route structure

```
src/routes/
├── +layout.svelte / +layout.ts    global shell (header, footer, theme); prerender = true (default for all routes)
├── +error.svelte                  404 / error boundary
├── +page.svelte / +page.ts        "/" — Pokédex list (prerendered; the master name index is baked in at build time)
├── pokemon/[name]/
│   └── +page.svelte / +page.ts    "/pokemon/[name]" — detail (prerender = false, client-rendered)
├── berries/
│   ├── +page.svelte / +page.ts    "/berries" — list (prerendered; every berry + its sprite fetched at build time)
│   └── [name]/
│       └── +page.svelte / +page.ts "/berries/[name]" — detail (prerender = false, client-rendered)
└── favorites/
    └── +page.svelte               "/favorites" — purely client-driven from the favorites store (no load function)
```

The app deploys as a static SPA (`@sveltejs/adapter-static`, `fallback: '404.html'`). Static routes (`/`, `/berries`, `/favorites`, the 404 page) are prerendered at build time — their HTML ships as-is. Dynamic routes (`/pokemon/[name]`, `/berries/[name]`) set `export const prerender = false` and render entirely client-side: on GitHub Pages, any request to a path that isn't one of the prerendered files falls through to `404.html`, which is the same SvelteKit app shell — the client router then reads the actual URL and renders the right page. This is why a direct hit on `/pokemon/pikachu` returns an HTTP 404 status for the _document_ request but still renders the correct page once the client script runs.

## Data flow

There is no backend of our own — every page talks directly to `https://pokeapi.co/api/v2`.

1. **`src/lib/api/schemas.ts`** — one zod schema per PokeAPI response shape actually consumed (`pokemon`, `pokemon-species`, `evolution-chain`, `generation`, `type`, `berry`, `item`, and the generic paginated list shape). Every fetch response is parsed through its schema before the app ever sees it — a shape drift in the upstream API surfaces as a thrown `ZodError` at the fetch site, not a silent `undefined` deep in a component.
2. **`src/lib/api/cache.ts`** — a single module-level `Map<string, Promise<unknown>>` keyed by request URL. `getCached(url, loader)` returns the in-flight or resolved promise for that URL if one exists, otherwise calls `loader()` and caches the promise immediately (before it resolves) so concurrent callers for the same URL never trigger duplicate network requests. On rejection the entry is evicted so a later call can retry.
3. **`src/lib/api/client.ts`** — thin typed wrappers (`getPokemon`, `getPokemonSpecies`, `getEvolutionChain`, `getGeneration`, `getType`, `getBerry`, `getItem`, `getPokemonList`, `getBerryList`) that build the URL, run it through `getCached`, and parse the JSON with the matching zod schema.
4. **`+page.ts` `load` functions** call these wrappers with the framework-provided `fetch` (so requests made during prerendering/SSR are handled correctly by SvelteKit) and return plain data to the page component.

### Per-page data strategy

- **`/` (list)** — the `load` function fetches the _entire_ PokeAPI name index once (`limit=100000`), which is cheap (a single request) and gets baked into the prerendered HTML. The page then does its own client-side filtering (search/generation/type), sorting, and paginates via `slice()` — no further network calls are needed to browse the _index_. Per-card sprite/type data is fetched lazily per visible card (and, when sorting by base-stat total, for the whole filtered set up front, since the sort itself depends on stats that aren't in the index).
- **`/pokemon/[name]`** — fetches the Pokémon, its species (for the flavor text and evolution-chain reference), the evolution chain, and then the sprite for every species in that chain (deduplicated, usually 1–3 extra requests, most already warm in the cache from browsing).
- **`/berries`** — fetches the full berry list, then every berry's detail _and_ its item sprite, all at build/prerender time — so the page ships fully populated with no client-side loading state at all.
- **`/berries/[name]`** and **`/favorites`** follow the same lazy, client-rendered pattern as the Pokémon detail page.

## State

Two Svelte 5 class-based rune stores, each a singleton instantiated once at module load:

- **`theme.svelte.ts`** — current theme (`'light' | 'dark'`), initialized from `localStorage` or `prefers-color-scheme`, persisted on change. A tiny inline script in `app.html` sets `data-theme` on `<html>` _before_ hydration to avoid a flash of the wrong theme.
- **`favorites.svelte.ts`** — an array of favorited Pokémon names, persisted to `localStorage`.

Both guard all `localStorage`/`document` access behind SvelteKit's `browser` check, since the same module is imported by prerendered (server-context) code.

## Design tokens & motion

`src/routes/layout.css` defines the whole design system as CSS custom properties (grayscale, semantic surface/text/brand colors, shadows, easing curves, a z-index scale) that flip via a `[data-theme="dark"]` selector rather than per-utility `dark:` classes. All animation respects `prefers-reduced-motion` (a single global media query disables animations/transitions app-wide, plus a couple of component-level overrides for JS-driven `svelte/transition` calls that check the media query directly). Only `transform`/`opacity` are animated for anything performance-sensitive (skeleton shimmer, card hover, stat bars) to stay off the main thread.
