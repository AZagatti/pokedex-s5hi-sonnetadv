<script lang="ts">
	import PokemonImage from '$lib/components/pokemon-image.svelte';
	import type { Pokemon } from '$lib/api/schemas';
	import { toTitleCase } from '$lib/utils/pokemon';

	interface Props {
		sprites: Pokemon['sprites'];
		name: string;
	}

	const { sprites, name }: Props = $props();

	const variants = $derived(
		[
			{ id: 'front', label: 'Front', src: sprites.front_default },
			{ id: 'back', label: 'Back', src: sprites.back_default },
			{ id: 'front-shiny', label: 'Shiny front', src: sprites.front_shiny },
			{ id: 'back-shiny', label: 'Shiny back', src: sprites.back_shiny }
		].filter((variant) => variant.src)
	);

	// reassigned by the inline onclick handler below, invisible to prefer-const's static analysis
	// oxlint-disable-next-line prefer-const
	let activeId = $state('front');
	const active = $derived(variants.find((variant) => variant.id === activeId) ?? variants[0]);
</script>

{#if variants.length > 0}
	<div class="sprite-switcher">
		<div class="preview">
			<PokemonImage alt="{toTitleCase(name)} — {active?.label}" size={96} src={active?.src ?? null} />
		</div>
		<div class="variant-buttons" role="group" aria-label="Sprite variant">
			{#each variants as variant (variant.id)}
				<button
					aria-pressed={variant.id === activeId}
					class="variant-button"
					class:active={variant.id === activeId}
					onclick={() => (activeId = variant.id)}
					type="button"
				>
					{variant.label}
				</button>
			{/each}
		</div>
	</div>
{/if}

<style>
	.sprite-switcher {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
	}

	.preview {
		width: 96px;
		height: 96px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--surface-sunken);
		border-radius: 0.75rem;
		image-rendering: pixelated;
	}

	.variant-buttons {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.375rem;
	}

	.variant-button {
		padding: 0.3rem 0.625rem;
		border-radius: 999px;
		border: none;
		background: var(--surface);
		color: var(--text-secondary);
		font-size: 0.75rem;
		font-weight: 600;
		cursor: pointer;
		transition: background-color 150ms ease, color 150ms ease;
	}

	.variant-button.active {
		background: var(--brand-strong);
		color: var(--brand-contrast);
	}
</style>
