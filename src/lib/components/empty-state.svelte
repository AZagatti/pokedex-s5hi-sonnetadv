<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		message: string;
		action?: Snippet;
	}

	const { title, message, action }: Props = $props();
</script>

<div class="empty-state">
	<p class="title">{title}</p>
	<p class="message">{message}</p>
	{#if action}
		{@render action()}
	{/if}
</div>

<style>
	.empty-state {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		gap: 0.5rem;
		padding: 4rem 1.5rem;
		color: var(--text-secondary);
	}

	.title {
		font-size: 1.125rem;
		font-weight: 700;
		color: var(--text-primary);
		margin: 0;
	}

	.message {
		margin: 0;
		max-width: 28rem;
	}
</style>
