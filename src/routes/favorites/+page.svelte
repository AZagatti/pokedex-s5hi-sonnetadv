<script lang="ts">
	import { getPokemon } from '$lib/api/client';
	import type { Pokemon } from '$lib/api/schemas';
	import EmptyState from '$lib/components/empty-state.svelte';
	import PokemonCard from '$lib/components/pokemon-card.svelte';
	import PokemonCardSkeleton from '$lib/components/pokemon-card-skeleton.svelte';
	import { favoritesStore } from '$lib/stores/favorites.svelte';
	import { base } from '$app/paths';

	const details = $state<Record<string, Pokemon>>({});

	$effect(() => {
		const {names} = favoritesStore;
		for (const name of names) {
			if (details[name]) {
				continue;
			}
			(async () => {
				details[name] = await getPokemon(fetch, name);
			})();
		}
	});

</script>

<svelte:head>
	<title>Favorites — Pokédex</title>
</svelte:head>

<section class="favorites-section">
	<h1>Favorites</h1>
	<p class="subtitle">Pokémon you've favorited, saved on this device.</p>

	{#if favoritesStore.names.length === 0}
		<EmptyState message="Tap the heart on any Pokémon card or detail page to save it here." title="No favorites yet">
			{#snippet action()}
				<a class="browse-link" href={`${base}/`}>Browse the Pokédex</a>
			{/snippet}
		</EmptyState>
	{:else}
		<div class="grid">
			{#each favoritesStore.names as name (name)}
				{#if details[name]}
					<PokemonCard pokemon={details[name]} />
				{:else}
					<PokemonCardSkeleton />
				{/if}
			{/each}
		</div>
	{/if}
</section>

<style>
	.favorites-section {
		max-width: 1200px;
		margin: 0 auto;
		padding: 1.5rem 1.25rem 3rem;
	}

	h1 {
		margin: 0 0 0.25rem;
		font-size: 1.75rem;
	}

	.subtitle {
		margin: 0 0 1.5rem;
		color: var(--text-secondary);
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
		gap: 1rem;
	}

	.browse-link {
		margin-top: 1rem;
		display: inline-block;
		padding: 0.625rem 1.25rem;
		border-radius: 999px;
		background: var(--brand-strong);
		color: var(--brand-contrast);
		text-decoration: none;
		font-weight: 600;
	}
</style>
