<script lang="ts">
	import BerryCard from '$lib/components/berry-card.svelte';
	import EmptyState from '$lib/components/empty-state.svelte';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Berries — Pokédex</title>
	<meta content="Browse every berry in the Pokémon world." name="description" />
</svelte:head>

<section class="berries-section">
	<h1>Berries</h1>
	<p class="subtitle">Every berry from the PokéAPI, with growth and flavor details.</p>

	{#if data.berries.length === 0}
		<EmptyState message="The berry list couldn't be loaded right now." title="No berries found" />
	{:else}
		<div class="grid">
			{#each data.berries as { berry, sprite } (berry.name)}
				<BerryCard {berry} {sprite} />
			{/each}
		</div>
	{/if}
</section>

<style>
	.berries-section {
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
</style>
