<script lang="ts">
	interface Props {
		src: string | null;
		alt: string;
		size?: number;
		priority?: boolean;
	}

	const { src, alt, size = 96, priority = false }: Props = $props();
</script>

{#if src}
	<img
		{alt}
		decoding="async"
		fetchpriority={priority ? 'high' : 'auto'}
		height={size}
		loading={priority ? 'eager' : 'lazy'}
		{src}
		width={size}
	/>
{:else}
	<div class="placeholder" style:width="{size}px" style:height="{size}px" role="img" aria-label={alt}></div>
{/if}

<style>
	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: contain;
		image-rendering: -webkit-optimize-contrast;
	}

	.placeholder {
		background: var(--surface-sunken);
		border-radius: 0.75rem;
	}
</style>
