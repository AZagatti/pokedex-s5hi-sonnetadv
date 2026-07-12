<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import Header from '$lib/components/header.svelte';

	const { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="description" content="A polished, animated Pokédex built with SvelteKit — browse, search, and favorite Pokémon and berries." />
</svelte:head>

<div class="app-shell">
	<Header />
	<main>
		{@render children()}
	</main>
	<footer>
		<p>
			Data from <a href="https://pokeapi.co" rel="noreferrer" target="_blank">PokéAPI</a>. Built with SvelteKit.
		</p>
	</footer>
</div>

<style>
	.app-shell {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	main {
		flex: 1;
		width: 100%;
	}

	footer {
		border-top: var(--border-hairline) solid var(--border);
		padding: 1.5rem 1.25rem;
		text-align: center;
	}

	footer p {
		margin: 0;
		font-size: 0.8125rem;
		color: var(--text-tertiary);
	}

	footer a {
		color: var(--text-secondary);
		text-decoration: underline;
	}
</style>
