<script lang="ts">
  import { Search, X } from "lucide-svelte";
  import { SvelteMap } from "svelte/reactivity";
  import { fetchGeneration, fetchPokemon, fetchType } from "$lib/api/pokemon";
  import PokemonCard from "$lib/components/pokemon-card.svelte";
  import TypeBadge from "$lib/components/type-badge.svelte";
  import { TYPE_COLORS } from "$lib/utils/pokemon";
  import type { PageProps } from "./$types";

  const { data }: PageProps = $props();

  const ALL_TYPES = Object.keys(TYPE_COLORS).toSorted();
  const GENERATIONS = [
    { id: 1, label: "Generation I" },
    { id: 2, label: "Generation II" },
    { id: 3, label: "Generation III" },
    { id: 4, label: "Generation IV" },
    { id: 5, label: "Generation V" },
    { id: 6, label: "Generation VI" },
    { id: 7, label: "Generation VII" },
    { id: 8, label: "Generation VIII" },
    { id: 9, label: "Generation IX" },
  ];
  const STATS_SORT_LIMIT = 200;
  const PAGE_SIZE = 30;

  let searchInput = $state("");
  let debouncedSearch = $state("");
  let selectedGeneration = $state<null | number>(null);
  let selectedTypes = $state<string[]>([]);
  let sortBy = $state<"dex" | "stats">("dex");
  let visibleCount = $state(PAGE_SIZE);
  let sentinel = $state<HTMLDivElement | undefined>();

  // `null` means the fetch for that key failed, distinct from an
  // as-yet-unfetched key (not in the map) or a legitimately empty result.
  const generationCache = new SvelteMap<number, Set<string> | null>();
  const typeCache = new SvelteMap<string, Set<string> | null>();
  const statTotals = new SvelteMap<string, number>();

  $effect(() => {
    const value = searchInput;
    const timer = setTimeout(() => {
      debouncedSearch = value;
    }, 250);
    return () => clearTimeout(timer);
  });

  const loadGeneration = async (id: number): Promise<void> => {
    try {
      const result = await fetchGeneration(id);
      generationCache.set(id, new Set(result.pokemon_species.map((s) => s.name)));
    } catch {
      generationCache.set(id, null);
    }
  };

  const loadType = async (type: string): Promise<void> => {
    try {
      const result = await fetchType(type);
      typeCache.set(type, new Set(result.pokemon.map((p) => p.pokemon.name)));
    } catch {
      typeCache.set(type, null);
    }
  };

  $effect(() => {
    const generation = selectedGeneration;
    if (generation === null || generationCache.has(generation)) {
      return;
    }
    loadGeneration(generation);
  });

  $effect(() => {
    for (const type of selectedTypes) {
      if (!typeCache.has(type)) {
        loadType(type);
      }
    }
  });

  const generationLoading = $derived(
    selectedGeneration !== null && !generationCache.has(selectedGeneration),
  );
  const typesLoading = $derived(selectedTypes.some((type) => !typeCache.has(type)));
  const generationFailed = $derived(
    selectedGeneration !== null && generationCache.get(selectedGeneration) === null,
  );
  const typesFailed = $derived(selectedTypes.some((type) => typeCache.get(type) === null));
  const filtersFailed = $derived(generationFailed || typesFailed);

  const retryFilters = (): void => {
    if (selectedGeneration !== null && generationCache.get(selectedGeneration) === null) {
      generationCache.delete(selectedGeneration);
    }
    for (const type of selectedTypes) {
      if (typeCache.get(type) === null) {
        typeCache.delete(type);
      }
    }
  };

  const filteredEntries = $derived.by(() => {
    let result = data.entries;

    const query = debouncedSearch.trim().toLowerCase();
    if (query) {
      result = result.filter((entry) => entry.name.includes(query));
    }

    if (selectedGeneration !== null) {
      const names = generationCache.get(selectedGeneration);
      result = names ? result.filter((entry) => names.has(entry.name)) : [];
    }

    for (const type of selectedTypes) {
      const names = typeCache.get(type);
      result = names ? result.filter((entry) => names.has(entry.name)) : [];
    }

    return result;
  });

  const canSortByStats = $derived(filteredEntries.length <= STATS_SORT_LIMIT);

  $effect(() => {
    if (sortBy === "stats" && !canSortByStats) {
      sortBy = "dex";
    }
  });

  const loadStatsTotal = async (name: string): Promise<void> => {
    try {
      const pokemon = await fetchPokemon(name);
      const total = pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
      statTotals.set(name, total);
    } catch {
      statTotals.set(name, 0);
    }
  };

  $effect(() => {
    if (sortBy !== "stats" || !canSortByStats) {
      return;
    }
    for (const entry of filteredEntries) {
      if (!statTotals.has(entry.name)) {
        loadStatsTotal(entry.name);
      }
    }
  });

  const statsLoading = $derived(
    sortBy === "stats" &&
      canSortByStats &&
      filteredEntries.some((entry) => !statTotals.has(entry.name)),
  );

  const sortedEntries = $derived.by(() => {
    if (sortBy !== "stats" || !canSortByStats) {
      return filteredEntries;
    }
    return [...filteredEntries].toSorted(
      (a, b) => (statTotals.get(b.name) ?? -1) - (statTotals.get(a.name) ?? -1),
    );
  });

  $effect(() => {
    // Reset pagination whenever the result set would change shape.
    void debouncedSearch;
    void selectedGeneration;
    void selectedTypes;
    void sortBy;
    visibleCount = PAGE_SIZE;
  });

  const visibleEntries = $derived(sortedEntries.slice(0, visibleCount));
  const hasMore = $derived(visibleCount < sortedEntries.length);
  const isFiltering = $derived(generationLoading || typesLoading);
  const hasActiveFilters = $derived(
    searchInput !== "" || selectedGeneration !== null || selectedTypes.length > 0 || sortBy !== "dex",
  );

  $effect(() => {
    if (!sentinel) {
      return;
    }
    const node = sentinel;
    const observer = new IntersectionObserver((observed) => {
      if (observed.some((entry) => entry.isIntersecting) && hasMore) {
        visibleCount += PAGE_SIZE;
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  });

  const toggleType = (type: string): void => {
    selectedTypes = selectedTypes.includes(type)
      ? selectedTypes.filter((entry) => entry !== type)
      : [...selectedTypes, type];
  };

  const clearFilters = (): void => {
    searchInput = "";
    debouncedSearch = "";
    selectedGeneration = null;
    selectedTypes = [];
    sortBy = "dex";
  };
</script>

<svelte:head>
  <title>Pokédex</title>
  <meta
    name="description"
    content="Browse, search, and filter every Pokémon with animated stats, evolutions, and more."
  />
</svelte:head>

<div
  class="sticky top-16 z-30 -mx-4 mb-6 border-b border-slate-200 bg-slate-50/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6 dark:border-slate-800 dark:bg-slate-950/95"
>
  <div class="flex flex-col gap-3">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
      <label class="relative flex-1">
        <span class="sr-only">Search Pokémon by name</span>
        <Search
          size={18}
          class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
        />
        <input
          type="search"
          placeholder="Search Pokémon…"
          bind:value={searchInput}
          class="w-full rounded-full border border-slate-200 bg-white py-2 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-red-400 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
        />
      </label>

      <select
        bind:value={selectedGeneration}
        class="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
        aria-label="Filter by generation"
      >
        <option value={null}>All generations</option>
        {#each GENERATIONS as generation (generation.id)}
          <option value={generation.id}>{generation.label}</option>
        {/each}
      </select>

      <select
        bind:value={sortBy}
        class="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
        aria-label="Sort order"
      >
        <option value="dex">Sort: Dex number</option>
        <option value="stats" disabled={!canSortByStats}>
          Sort: Base stat total{canSortByStats ? "" : " (narrow filters to enable)"}
        </option>
      </select>

      {#if hasActiveFilters}
        <button
          type="button"
          onclick={clearFilters}
          class="flex items-center gap-1 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <X size={16} />
          Clear filters
        </button>
      {/if}
    </div>

    <div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter by type">
      {#each ALL_TYPES as type (type)}
        <button
          type="button"
          onclick={() => toggleType(type)}
          aria-pressed={selectedTypes.includes(type)}
          class="rounded-full transition-opacity {selectedTypes.includes(type) ? '' : 'opacity-50 hover:opacity-80'}"
        >
          <TypeBadge {type} size="sm" />
        </button>
      {/each}
    </div>
  </div>
</div>

{#if isFiltering}
  <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
    {#each Array(10) as _, index (index)}
      <div class="h-56 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" aria-hidden="true"></div>
    {/each}
  </div>
{:else if filtersFailed}
  <div class="flex flex-col items-center gap-3 py-24 text-center">
    <p class="text-lg font-semibold text-slate-700 dark:text-slate-300">Couldn't load filter data</p>
    <p class="text-sm text-slate-500 dark:text-slate-400">
      The generation or type filter failed to load. Check your connection and try again.
    </p>
    <button
      type="button"
      onclick={retryFilters}
      class="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-900"
    >
      Retry
    </button>
  </div>
{:else if sortedEntries.length === 0}
  <div class="flex flex-col items-center gap-3 py-24 text-center">
    <p class="text-lg font-semibold text-slate-700 dark:text-slate-300">No Pokémon match your filters</p>
    <p class="text-sm text-slate-500 dark:text-slate-400">Try a different search term or clear your filters.</p>
    <button
      type="button"
      onclick={clearFilters}
      class="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-900"
    >
      Clear filters
    </button>
  </div>
{:else}
  {#if statsLoading}
    <p class="mb-4 text-sm text-slate-500 dark:text-slate-400">Calculating stat totals…</p>
  {/if}
  <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
    {#each visibleEntries as entry (entry.name)}
      <PokemonCard name={entry.name} />
    {/each}
  </div>
  {#if hasMore}
    <div bind:this={sentinel} class="h-10 w-full"></div>
  {/if}
{/if}
