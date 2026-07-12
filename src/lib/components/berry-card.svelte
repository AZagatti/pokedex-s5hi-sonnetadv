<script lang="ts">
	import { base } from '$app/paths';
	import PokemonImage from '$lib/components/pokemon-image.svelte';
	import type { Berry } from '$lib/api/schemas';
	import { toTitleCase } from '$lib/utils/pokemon';

	interface Props {
		berry: Berry;
		sprite: string | null;
	}

	const { berry, sprite }: Props = $props();
</script>

<a class="card" href={`${base}/berries/${berry.name}`}>
	<div class="art">
		<PokemonImage alt={toTitleCase(berry.name)} size={64} src={sprite} />
	</div>
	<h2>{toTitleCase(berry.name)} Berry</h2>
	<p class="firmness">{toTitleCase(berry.firmness.name)}</p>
</a>

<style>
	.card {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.25rem;
		padding: 1.25rem 1rem 1rem;
		border-radius: 1.25rem;
		background: var(--surface);
		box-shadow: var(--shadow-sm);
		text-decoration: none;
		color: var(--text-primary);
		transition: transform 200ms var(--ease-out-quad), box-shadow 200ms var(--ease-out-quad);
	}

	.card:hover {
		transform: translateY(-4px);
		box-shadow: var(--shadow-md);
	}

	@media (prefers-reduced-motion: reduce) {
		.card:hover {
			transform: none;
		}
	}

	.art {
		width: 64px;
		height: 64px;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 0.5rem;
	}

	h2 {
		margin: 0;
		font-size: 0.9375rem;
		font-weight: 700;
		text-align: center;
	}

	.firmness {
		margin: 0;
		font-size: 0.75rem;
		color: var(--text-tertiary);
	}
</style>
