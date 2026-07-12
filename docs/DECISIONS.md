# Decisions

Why each pinned choice in the spec, plus the calls made within that spec.

## SvelteKit + Svelte 5 runes

Runes (`$state`, `$derived`, `$effect`) give explicit, granular reactivity instead of implicit top-level `let` reactivity — important here because several pieces of state need precise control over _when_ they're computed: synchronously during prerendering (`$derived`, which runs everywhere) versus only after hydration (`$effect`, which never runs during SSR/prerendering). The list page's sort logic leans on exactly this distinction (see `docs/ARCHITECTURE.md` and the CLS fix noted in `NOTES.md`).

## `@sveltejs/adapter-static` in SPA mode

GitHub Pages serves static files only — no Node server, no edge functions. `adapter-static` with a `fallback: '404.html'` turns the whole app into a single-page app: static routes prerender to real HTML (good for SEO/first-paint), and GitHub Pages' behavior of serving `404.html` for any unmatched path doubles as the SPA fallback for the two genuinely dynamic routes (`/pokemon/[name]`, `/berries/[name]`) that can't be prerendered (there are ~1300 Pokémon and enumerating every one as a build-time route would make every deploy fetch >1300 pages twice — once for the list index at build time, again per detail page).

## Tailwind CSS v4 for layout, hand-written CSS for motion and tokens

Tailwind's utility classes are fast for spacing/flex/grid layout, but the spec also wants type-colored gradients, animated stat bars, and a light/dark design-token system — those are more legible as plain CSS custom properties than as long utility chains, and centralizing them in `layout.css` means the whole theme flips by swapping one `[data-theme]` attribute rather than doubling every color utility with a `dark:` variant.

## zod schemas per consumed shape (not the whole PokeAPI surface)

The spec says "a schema per PokeAPI shape you consume" — deliberately scoped to the ~8 endpoints this app actually calls (`pokemon`, `pokemon-species`, `evolution-chain`, `generation`, `type`, `berry`, `item`, and the generic list shape), not an exhaustive mirror of PokeAPI's full schema. Modeling fields this app never reads would be dead code that still has to be kept in sync with an API we don't control.

## In-memory `Map` cache, not a data-fetching library

The spec pins native `fetch` + a small in-memory cache, explicitly ruling out something like TanStack Query. The cache in `src/lib/api/cache.ts` is ~20 lines: cache the _promise_, not just the resolved value, so concurrent requests for the same URL (common here — a card's own detail fetch can race the list page's stat-sort fetch for the same Pokémon) collapse into one network request instead of two.

## lucide-svelte over `@lucide/svelte`

`lucide-svelte` prints an npm deprecation warning in favor of `@lucide/svelte` — noted and kept anyway because the spec pins `lucide-svelte` by name and explicitly says not to substitute libraries. Worth revisiting if the old package is ever actually removed rather than just deprecated.

## ultracite (oxlint + oxfmt) autofix caveats

`ultracite fix` occasionally rewrites code in ways that are _technically_ a valid application of its rule but wrong for this specific codebase — most notably `prefer-const`, which can't see reassignment that happens through Svelte's `bind:`/`bind:this` or through an inline template event handler (`onclick={() => (x = ...)}`), and would silently turn a `let` that's genuinely reassigned back into a `const`, breaking the binding. Every such spot is protected with a real `// oxlint-disable-next-line prefer-const` directive (not just a comment — plain comments don't survive the next autofix pass). See `NOTES.md` for the full incident list; if you add a new two-way-bound `$state` variable, check whether it needs the same protection.

## Berry sprites via the `item` endpoint, not a hardcoded CDN path

Each berry's sprite isn't on the `berry` endpoint itself — it's on the `item` resource the berry references (e.g. `cheri-berry`). Rather than hardcode a `{name}-berry` URL pattern (fragile — a few berries' item names don't map 1:1 to display names) or reach for an external sprite CDN, the berries pages fetch the exact `item.url` the berry response gives, going through the same cached/validated client as everything else.

## Lighthouse Performance category not scored via `lighthouse_audit`

The chrome-devtools MCP's `lighthouse_audit` tool deliberately excludes the Performance category (its own tool description says so) and points to `performance_start_trace` instead — which is what was used here (see the CLS investigation in `NOTES.md`). So there's no single numeric Lighthouse Performance score in this repo's verification trail; in its place, Core Web Vitals were measured directly from the trace on the live deploy: CLS 0.00 and LCP well under 500ms on all four pages, both comfortably inside the "good" thresholds a Performance score of ≥90 would require. Accessibility, Best Practices, and SEO are all 100/100 via `lighthouse_audit` itself.

## Deploying from a branch other than `main`

Not really a design decision so much as an operational one, but worth recording here since it affects how to read this repo: `main` already contained commits from an independent, concurrent build of this same spec by the time this session tried to push (see `NOTES.md`). This branch (`pokedex-build-off-rshas1`) is the complete, fully-tested implementation, deployed and verified independently rather than merged into (or force-pushed over) the other session's work.
