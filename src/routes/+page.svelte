<script lang="ts">
	import { getGeneration, getPokemon, getType } from '$lib/api/client';
	import type { Pokemon } from '$lib/api/schemas';
	import EmptyState from '$lib/components/empty-state.svelte';
	import FilterToolbar from '$lib/components/filter-toolbar.svelte';
	import PokemonCard from '$lib/components/pokemon-card.svelte';
	import PokemonCardSkeleton from '$lib/components/pokemon-card-skeleton.svelte';
	import { statTotal } from '$lib/utils/pokemon';
	import { mapWithConcurrency } from '$lib/utils/list-state';
	import type { PokedexEntry, SortMode } from '$lib/utils/list-state';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const allEntries: PokedexEntry[] = $derived(data.entries);

	const PAGE_SIZE = 30;

	// bound two-way to FilterToolbar's $bindable props — reassigned by the child, invisible to prefer-const's static analysis
	// oxlint-disable-next-line prefer-const
	let searchQuery = $state('');
	let debouncedQuery = $state('');
	// oxlint-disable-next-line prefer-const
	let selectedGeneration = $state<number | null>(null);
	// oxlint-disable-next-line prefer-const
	let selectedTypes = $state<string[]>([]);
	// oxlint-disable-next-line prefer-const
	let sortBy = $state<SortMode>('dex');

	const generationCache = new Map<number, Set<string>>();
	const typeCache = new Map<string, Set<string>>();
	let generationNames = $state<Set<string> | null>(null);
	let typeNameSets = $state<Record<string, Set<string>>>({});
	let generationLoading = $state(false);
	let typesLoading = $state(false);
	const filtersLoading = $derived(generationLoading || typesLoading);

	const details = $state<Record<string, Pokemon>>({});
	const statTotals = $state<Record<string, number>>({});
	let statSortLoading = $state(false);
	let visibleCount = $state(PAGE_SIZE);

	// bound via bind:this — reassigned by Svelte when the element mounts, invisible to prefer-const's static analysis
	// oxlint-disable-next-line prefer-const
	let sentinel = $state<HTMLDivElement | undefined>();

	$effect(() => {
		const query = searchQuery;
		const timer = setTimeout(() => {
			debouncedQuery = query;
		}, 250);
		return () => clearTimeout(timer);
	});

	$effect(() => {
		const generation = selectedGeneration;
		if (generation === null) {
			generationNames = null;
			return;
		}
		const cached = generationCache.get(generation);
		if (cached) {
			generationNames = cached;
			return;
		}
		generationLoading = true;
		(async () => {
			try {
				const result = await getGeneration(fetch, generation);
				const names = new Set(result.pokemon_species.map((species) => species.name));
				generationCache.set(generation, names);
				if (selectedGeneration === generation) {
					generationNames = names;
				}
			} finally {
				generationLoading = false;
			}
		})();
	});

	$effect(() => {
		const types = selectedTypes;
		const missing = types.filter((type) => !typeCache.has(type));
		if (missing.length === 0) {
			return;
		}
		typesLoading = true;
		(async () => {
			try {
				await Promise.all(
					missing.map(async (type) => {
						const result = await getType(fetch, type);
						const names = new Set(result.pokemon.map((entry) => entry.pokemon.name));
						typeCache.set(type, names);
					})
				);
			} finally {
				typeNameSets = Object.fromEntries(typeCache);
				typesLoading = false;
			}
		})();
	});

	const filteredEntries = $derived.by(() => {
		let list = allEntries;
		const query = debouncedQuery.trim().toLowerCase();
		if (query) {
			list = list.filter((entry) => entry.name.includes(query));
		}
		if (selectedGeneration !== null) {
			list = generationNames ? list.filter((entry) => generationNames?.has(entry.name)) : [];
		}
		for (const type of selectedTypes) {
			const names = typeNameSets[type];
			list = names ? list.filter((entry) => names.has(entry.name)) : [];
		}
		return list;
	});

	// Synchronous (not $state+$effect) so the dex-sort default renders
	// identically during prerendering and after hydration — no post-load
	// layout shift. Only the stat-total sort genuinely needs async fetching.
	const dexSortedEntries = $derived([...filteredEntries].toSorted((a, b) => a.id - b.id));
	let statSortedEntries = $state<PokedexEntry[]>([]);
	const sortedEntries = $derived(sortBy === 'stat-total' ? statSortedEntries : dexSortedEntries);

	$effect(() => {
		const list = filteredEntries;
		const mode = sortBy;

		if (mode !== 'stat-total') {
			statSortLoading = false;
			return;
		}

		statSortLoading = true;
		let cancelled = false;
		(async () => {
			const withStats = await mapWithConcurrency(list, 12, async (entry) => {
				if (!(entry.name in statTotals)) {
					const pokemon = await getPokemon(fetch, entry.name);
					statTotals[entry.name] = statTotal(pokemon.stats);
					details[entry.name] = pokemon;
				}
				return entry;
			});
			if (cancelled) {
				return;
			}
			statSortedEntries = [...withStats].toSorted(
				(a, b) => (statTotals[b.name] ?? 0) - (statTotals[a.name] ?? 0)
			);
			statSortLoading = false;
		})();

		return () => {
			cancelled = true;
			statSortLoading = false;
		};
	});

	$effect(() => {
		void filteredEntries;
		void sortBy;
		visibleCount = PAGE_SIZE;
	});

	const visibleEntries = $derived(sortedEntries.slice(0, visibleCount));

	$effect(() => {
		const entries = visibleEntries;
		for (const entry of entries) {
			if (details[entry.name]) {
				continue;
			}
			(async () => {
				details[entry.name] = await getPokemon(fetch, entry.name);
			})();
		}
	});

	$effect(() => {
		if (!sentinel) {
			return;
		}
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0]?.isIntersecting) {
					visibleCount = Math.min(visibleCount + PAGE_SIZE, sortedEntries.length);
				}
			},
			{ rootMargin: '400px' }
		);
		observer.observe(sentinel);
		return () => observer.disconnect();
	});

	const hasMore = $derived(visibleCount < sortedEntries.length);
</script>

<svelte:head>
	<title>Pokédex</title>
</svelte:head>

<h1 class="visually-hidden">Pokédex</h1>

<FilterToolbar
	bind:searchQuery
	bind:selectedGeneration
	bind:selectedTypes
	bind:sortBy
	resultCount={filteredEntries.length}
/>

<section class="list-section">
	{#if filtersLoading || statSortLoading}
		<div class="grid">
			{#each Array(PAGE_SIZE) as _, i (i)}
				<PokemonCardSkeleton />
			{/each}
		</div>
	{:else if filteredEntries.length === 0}
		<EmptyState
			message="Try a different name, or clear your search and filters to see the full Pokédex."
			title="No Pokémon match your filters"
		/>
	{:else}
		<div class="grid">
			{#each visibleEntries as entry (entry.name)}
				{#if details[entry.name]}
					<PokemonCard pokemon={details[entry.name]} />
				{:else}
					<PokemonCardSkeleton />
				{/if}
			{/each}
		</div>
		{#if hasMore}
			<div bind:this={sentinel} class="sentinel">
				<div class="grid loading-row">
					{#each Array(Math.min(7, sortedEntries.length - visibleCount)) as _, i (i)}
						<PokemonCardSkeleton />
					{/each}
				</div>
			</div>
		{/if}
	{/if}
</section>

<style>
	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}

	.list-section {
		max-width: 1200px;
		margin: 0 auto;
		padding: 1.5rem 1.25rem 3rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
		gap: 1rem;
	}

	.sentinel {
		margin-top: 1rem;
	}

	.loading-row {
		grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
	}
</style>
