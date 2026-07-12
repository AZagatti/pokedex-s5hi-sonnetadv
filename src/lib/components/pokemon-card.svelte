<script lang="ts">
	import { base } from '$app/paths';
	import FavoriteButton from '$lib/components/favorite-button.svelte';
	import PokemonImage from '$lib/components/pokemon-image.svelte';
	import TypeBadge from '$lib/components/type-badge.svelte';
	import type { Pokemon } from '$lib/api/schemas';
	import { paddedId, toTitleCase, typeColor } from '$lib/utils/pokemon';

	interface Props {
		pokemon: Pokemon;
	}

	const { pokemon }: Props = $props();

	const artwork = $derived(
		pokemon.sprites.other?.['official-artwork']?.front_default ?? pokemon.sprites.front_default
	);
	const primaryColor = $derived(typeColor(pokemon.types[0]?.type.name ?? 'normal'));
</script>

<a class="card" href={`${base}/pokemon/${pokemon.name}`} style:--card-color={primaryColor}>
	<div class="favorite-slot">
		<FavoriteButton name={pokemon.name} size={18} />
	</div>
	<div class="art">
		<PokemonImage alt={toTitleCase(pokemon.name)} size={112} src={artwork} />
	</div>
	<p class="dex-number">{paddedId(pokemon.id)}</p>
	<h2>{toTitleCase(pokemon.name)}</h2>
	<div class="types">
		{#each pokemon.types as { type } (type.name)}
			<TypeBadge size="sm" type={type.name} />
		{/each}
	</div>
</a>

<style>
	.card {
		position: relative;
		isolation: isolate;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.25rem;
		padding: 1.25rem 1rem 1rem;
		border-radius: 1.25rem;
		background:
			radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--card-color) 16%, transparent), transparent 70%),
			var(--surface);
		box-shadow: var(--shadow-sm);
		text-decoration: none;
		color: var(--text-primary);
		transition: transform 200ms var(--ease-out-quad), box-shadow 200ms var(--ease-out-quad);
	}

	.card:hover {
		transform: translateY(-4px);
		box-shadow: var(--shadow-md);
	}

	.card:active {
		transform: translateY(-1px) scale(0.99);
	}

	@media (prefers-reduced-motion: reduce) {
		.card:hover {
			transform: none;
		}
	}

	.favorite-slot {
		position: absolute;
		top: 0.5rem;
		right: 0.5rem;
	}

	.art {
		width: 112px;
		height: 112px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.dex-number {
		margin: 0;
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--text-tertiary);
		font-variant-numeric: tabular-nums;
	}

	h2 {
		margin: 0;
		font-size: 1rem;
		font-weight: 700;
	}

	.types {
		display: flex;
		gap: 0.375rem;
		margin-top: 0.25rem;
		flex-wrap: wrap;
		justify-content: center;
	}
</style>
