<script lang="ts">
	import { toTitleCase, typeColor, typeTextColor } from '$lib/utils/pokemon';

	interface Props {
		type: string;
		size?: 'sm' | 'md';
	}

	const { type, size = 'md' }: Props = $props();
	const color = $derived(typeColor(type));
	const textColor = $derived(typeTextColor(type));
</script>

<span class="badge {size}" style:--badge-color={color} style:--badge-text={textColor}>
	{toTitleCase(type)}
</span>

<style>
	.badge {
		display: inline-flex;
		align-items: center;
		border-radius: 999px;
		font-weight: 600;
		color: var(--badge-text);
		background: color-mix(in srgb, var(--badge-color) 88%, black 6%);
		line-height: 1;
		white-space: nowrap;
	}

	.badge.md {
		padding: 0.3125rem 0.75rem;
		font-size: 0.75rem;
	}

	.badge.sm {
		padding: 0.25rem 0.5rem;
		font-size: 0.6875rem;
	}
</style>
