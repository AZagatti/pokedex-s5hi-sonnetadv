<script lang="ts">
	import { page } from '$app/state';
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>{page.status} — Pokédex</title>
</svelte:head>

<div class="error-page">
	<p class="code">{page.status}</p>
	<h1>{page.status === 404 ? 'Pokémon not found' : 'Something went wrong'}</h1>
	<p class="message">
		{page.error?.message ?? "This route wandered off into the tall grass and couldn't be found."}
	</p>
	<a class="home-link" href={`${base}/`}>Back to the Pokédex</a>
</div>

<style>
	.error-page {
		min-height: calc(100vh - 8rem);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: 2rem 1.25rem;
		gap: 0.5rem;
	}

	.code {
		font-size: 4rem;
		font-weight: 800;
		margin: 0;
		color: var(--brand);
		font-variant-numeric: tabular-nums;
	}

	h1 {
		margin: 0;
		font-size: 1.5rem;
	}

	.message {
		color: var(--text-secondary);
		max-width: 32rem;
	}

	.home-link {
		margin-top: 1rem;
		padding: 0.625rem 1.25rem;
		border-radius: 999px;
		background: var(--brand-strong);
		color: var(--brand-contrast);
		text-decoration: none;
		font-weight: 600;
		transition: transform 150ms ease;
	}

	.home-link:active {
		transform: scale(0.96);
	}
</style>
