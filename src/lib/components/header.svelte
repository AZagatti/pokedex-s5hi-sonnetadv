<script lang="ts">
	import { page } from '$app/state';
	import { base } from '$app/paths';
	import { themeStore } from '$lib/stores/theme.svelte';
	import { Moon, Sprout, Sun } from 'lucide-svelte';

	const links = [
		{ href: `${base}/`, label: 'Pokédex', match: `${base}/` },
		{ href: `${base}/berries`, label: 'Berries', match: `${base}/berries` },
		{ href: `${base}/favorites`, label: 'Favorites', match: `${base}/favorites` }
	];

	const isActive = (match: string): boolean => {
		if (match === `${base}/`) {
			return page.url.pathname === `${base}/` || page.url.pathname === base;
		}
		return page.url.pathname.startsWith(match);
	};
</script>

<header class="site-header">
	<div class="header-inner">
		<a class="brand" href={`${base}/`}>
			<Sprout aria-hidden="true" size={22} />
			<span>Pokédex</span>
		</a>

		<nav aria-label="Primary">
			<ul>
				{#each links as link (link.href)}
					<li>
						<a href={link.href} aria-current={isActive(link.match) ? 'page' : undefined}>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<button
			aria-label={themeStore.current === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
			class="theme-toggle"
			onclick={() => themeStore.toggle()}
			type="button"
		>
			{#if themeStore.current === 'dark'}
				<Sun aria-hidden="true" size={20} />
			{:else}
				<Moon aria-hidden="true" size={20} />
			{/if}
		</button>
	</div>
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: var(--z-header);
		background: color-mix(in srgb, var(--surface) 88%, transparent);
		backdrop-filter: blur(12px);
		border-bottom: var(--border-hairline) solid var(--border);
	}

	.header-inner {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0.75rem 1.25rem;
		display: flex;
		align-items: center;
		gap: 1.5rem;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-weight: 700;
		font-size: 1.125rem;
		text-decoration: none;
		color: var(--text-primary);
		flex-shrink: 0;
	}

	.brand :global(svg) {
		color: var(--brand);
	}

	nav {
		flex: 1;
		overflow-x: auto;
	}

	nav ul {
		list-style: none;
		display: flex;
		gap: 0.25rem;
		margin: 0;
		padding: 0;
	}

	nav a {
		display: block;
		padding: 0.5rem 0.75rem;
		border-radius: 0.5rem;
		text-decoration: none;
		font-weight: 500;
		font-size: 0.9375rem;
		color: var(--text-secondary);
		white-space: nowrap;
		transition: background-color 150ms ease, color 150ms ease;
	}

	nav a:hover {
		background: var(--surface-raised);
		color: var(--text-primary);
	}

	nav a[aria-current='page'] {
		background: color-mix(in srgb, var(--brand) 14%, transparent);
		color: var(--brand-strong);
	}

	.theme-toggle {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 999px;
		border: none;
		background: var(--surface-raised);
		color: var(--text-primary);
		cursor: pointer;
		flex-shrink: 0;
		transition: background-color 150ms ease, transform 150ms ease;
	}

	.theme-toggle:hover {
		background: var(--surface-sunken);
	}

	.theme-toggle:active {
		transform: scale(0.94);
	}
</style>
