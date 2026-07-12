<script lang="ts">
	import { favoritesStore } from '$lib/stores/favorites.svelte';
	import { Heart } from 'lucide-svelte';

	interface Props {
		name: string;
		size?: number;
	}

	const { name, size = 20 }: Props = $props();
	const active = $derived(favoritesStore.has(name));

	const handleClick = (event: MouseEvent) => {
		event.preventDefault();
		event.stopPropagation();
		favoritesStore.toggle(name);
	};
</script>

<button
	aria-label={active ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
	aria-pressed={active}
	class="favorite-button"
	class:active
	onclick={handleClick}
	type="button"
>
	<Heart aria-hidden="true" fill={active ? 'currentColor' : 'none'} size={size} />
</button>

<style>
	.favorite-button {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 999px;
		border: none;
		background: color-mix(in srgb, var(--surface) 70%, transparent);
		color: var(--text-secondary);
		cursor: pointer;
		transition: transform 150ms ease, color 150ms ease;
	}

	.favorite-button:hover {
		color: #ef4444;
	}

	.favorite-button.active {
		color: #ef4444;
	}

	.favorite-button:active {
		transform: scale(0.9);
	}
</style>
