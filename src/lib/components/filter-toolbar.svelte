<script lang="ts">
	import { GENERATIONS, POKEMON_TYPES, toTitleCase, typeColor } from '$lib/utils/pokemon';
	import { Search, X } from 'lucide-svelte';
	import type { SortMode } from '$lib/utils/list-state';

	interface Props {
		searchQuery: string;
		selectedGeneration: number | null;
		selectedTypes: string[];
		sortBy: SortMode;
		resultCount: number;
	}

	let {
		searchQuery = $bindable(),
		selectedGeneration = $bindable(),
		selectedTypes = $bindable(),
		sortBy = $bindable(),
		// oxlint-disable-next-line prefer-const -- must share `let` with the $bindable props above
		resultCount
	}: Props = $props();

	const hasActiveFilters = $derived(
		searchQuery.trim() !== '' || selectedGeneration !== null || selectedTypes.length > 0 || sortBy !== 'dex'
	);

	const toggleType = (type: string) => {
		selectedTypes = selectedTypes.includes(type)
			? selectedTypes.filter((entry) => entry !== type)
			: [...selectedTypes, type];
	};

	const clearFilters = () => {
		searchQuery = '';
		selectedGeneration = null;
		selectedTypes = [];
		sortBy = 'dex';
	};
</script>

<div class="toolbar">
	<div class="row">
		<label class="search" for="pokemon-search">
			<span class="visually-hidden">Search Pokémon by name</span>
			<Search aria-hidden="true" size={18} />
			<input
				id="pokemon-search"
				bind:value={searchQuery}
				placeholder="Search Pokémon by name…"
				type="search"
			/>
		</label>

		<label class="select-field">
			<span>Generation</span>
			<select bind:value={selectedGeneration}>
				<option value={null}>All</option>
				{#each GENERATIONS as gen (gen.id)}
					<option value={gen.id}>{gen.label}</option>
				{/each}
			</select>
		</label>

		<label class="select-field">
			<span>Sort</span>
			<select bind:value={sortBy}>
				<option value="dex">Dex number</option>
				<option value="stat-total">Base stat total</option>
			</select>
		</label>

		{#if hasActiveFilters}
			<button class="clear-button" onclick={clearFilters} type="button">
				<X aria-hidden="true" size={16} />
				Clear filters
			</button>
		{/if}
	</div>

	<div class="row types-row" role="group" aria-label="Filter by type">
		{#each POKEMON_TYPES as type (type)}
			{@const active = selectedTypes.includes(type)}
			<button
				aria-pressed={active}
				class="type-chip"
				class:active
				onclick={() => toggleType(type)}
				style:--chip-color={typeColor(type)}
				type="button"
			>
				{toTitleCase(type)}
			</button>
		{/each}
	</div>

	<p class="result-count" aria-live="polite">{resultCount} Pokémon found</p>
</div>

<style>
	.toolbar {
		position: sticky;
		top: 3.75rem;
		z-index: var(--z-dropdown);
		background: color-mix(in srgb, var(--surface-sunken) 92%, transparent);
		backdrop-filter: blur(10px);
		padding: 1rem 1.25rem;
		border-bottom: var(--border-hairline) solid var(--border);
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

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

	.search {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		flex: 1 1 16rem;
		padding: 0.5rem 0.875rem;
		border-radius: 0.75rem;
		background: var(--surface);
		box-shadow: var(--shadow-sm);
		color: var(--text-secondary);
	}

	.search:focus-within {
		box-shadow: 0 0 0 2px var(--brand);
	}

	.search input {
		border: none;
		outline: none;
		background: transparent;
		color: var(--text-primary);
		font-size: 16px;
		width: 100%;
	}

	.select-field {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.8125rem;
		color: var(--text-secondary);
	}

	.select-field select {
		padding: 0.5rem 0.625rem;
		border-radius: 0.75rem;
		border: none;
		background: var(--surface);
		box-shadow: var(--shadow-sm);
		color: var(--text-primary);
		font-size: 0.875rem;
	}

	.clear-button {
		display: flex;
		align-items: center;
		gap: 0.375rem;
		padding: 0.5rem 0.875rem;
		border-radius: 0.75rem;
		border: none;
		background: var(--surface);
		color: var(--text-secondary);
		font-size: 0.8125rem;
		font-weight: 600;
		cursor: pointer;
		transition: color 150ms ease, background-color 150ms ease;
	}

	.clear-button:hover {
		color: var(--brand-strong);
		background: color-mix(in srgb, var(--brand) 10%, var(--surface));
	}

	.types-row {
		gap: 0.5rem;
		overflow-x: auto;
		padding-bottom: 0.125rem;
	}

	.type-chip {
		flex-shrink: 0;
		padding: 0.375rem 0.75rem;
		border-radius: 999px;
		border: var(--border-hairline) solid var(--border);
		background: var(--surface);
		color: var(--text-secondary);
		font-size: 0.8125rem;
		font-weight: 600;
		cursor: pointer;
		transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;
		min-height: 2.25rem;
	}

	.type-chip.active {
		background: var(--chip-color);
		border-color: var(--chip-color);
		color: white;
	}

	.result-count {
		margin: 0;
		font-size: 0.8125rem;
		color: var(--text-tertiary);
		font-variant-numeric: tabular-nums;
	}
</style>
