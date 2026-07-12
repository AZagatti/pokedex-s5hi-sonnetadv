<script lang="ts">
	import { base } from '$app/paths';
	import CryButton from '$lib/components/cry-button.svelte';
	import EvolutionChain from '$lib/components/evolution-chain.svelte';
	import FavoriteButton from '$lib/components/favorite-button.svelte';
	import PokemonImage from '$lib/components/pokemon-image.svelte';
	import SpriteSwitcher from '$lib/components/sprite-switcher.svelte';
	import StatBar from '$lib/components/stat-bar.svelte';
	import TypeBadge from '$lib/components/type-badge.svelte';
	import { paddedId, STAT_LABELS, statTotal, toTitleCase, typeColor } from '$lib/utils/pokemon';
	import { ArrowLeft } from 'lucide-svelte';
	import { fly } from 'svelte/transition';
	import { browser } from '$app/environment';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const pokemon = $derived(data.pokemon);
	const species = $derived(data.species);
	const evolutionStages = $derived(data.evolutionStages);
	const stageSprites = $derived(data.stageSprites);

	const reducedMotion = browser && globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const flyDuration = reducedMotion ? 0 : 400;

	const artwork = $derived(
		pokemon.sprites.other?.['official-artwork']?.front_default ?? pokemon.sprites.front_default
	);
	const primaryColor = $derived(typeColor(pokemon.types[0]?.type.name ?? 'normal'));
	const total = $derived(statTotal(pokemon.stats));
	const flavorText = $derived(
		species?.flavor_text_entries
			.find((entry) => entry.language.name === 'en')
			?.flavor_text.replaceAll(/[\f\n\r]/gu, ' ')
	);
	const exampleMoves = $derived(pokemon.moves.slice(0, 10));
</script>

<svelte:head>
	<title>{toTitleCase(pokemon.name)} — Pokédex</title>
	<meta content={flavorText ?? `Details for ${toTitleCase(pokemon.name)}`} name="description" />
</svelte:head>

<div class="detail-page" style:--hero-color={primaryColor}>
	<div class="hero">
		<a class="back-link" href={`${base}/`}>
			<ArrowLeft aria-hidden="true" size={18} />
			Back to Pokédex
		</a>

		{#key pokemon.name}
			<div class="hero-content">
				<div class="artwork" in:fly={{ y: 24, duration: flyDuration }}>
					<PokemonImage alt={toTitleCase(pokemon.name)} priority size={240} src={artwork} />
				</div>
				<div class="heading">
					<div class="heading-row">
						<p class="dex-number">{paddedId(pokemon.id)}</p>
						<FavoriteButton name={pokemon.name} />
					</div>
					<h1>{toTitleCase(pokemon.name)}</h1>
					<div class="types">
						{#each pokemon.types as { type } (type.name)}
							<TypeBadge type={type.name} />
						{/each}
					</div>
					{#if flavorText}
						<p class="flavor-text">{flavorText}</p>
					{/if}
					<div class="metrics">
						<div>
							<span class="metric-label">Height</span>
							<span class="metric-value">{(pokemon.height / 10).toFixed(1)} m</span>
						</div>
						<div>
							<span class="metric-label">Weight</span>
							<span class="metric-value">{(pokemon.weight / 10).toFixed(1)} kg</span>
						</div>
					</div>
					<CryButton name={pokemon.name} src={pokemon.cries?.latest ?? null} />
				</div>
			</div>
		{/key}
	</div>

	<div class="content-grid">
		<section class="card" aria-labelledby="stats-heading">
			<h2 id="stats-heading">Base stats</h2>
			<div class="stats-list">
				{#each pokemon.stats as stat (stat.stat.name)}
					<StatBar color={primaryColor} label={STAT_LABELS[stat.stat.name] ?? stat.stat.name} value={stat.base_stat} />
				{/each}
			</div>
			<p class="stats-total">Total: <strong>{total}</strong></p>
		</section>

		<section class="card" aria-labelledby="abilities-heading">
			<h2 id="abilities-heading">Abilities</h2>
			<ul class="abilities">
				{#each pokemon.abilities as ability (ability.ability.name)}
					<li>
						{toTitleCase(ability.ability.name)}
						{#if ability.is_hidden}
							<span class="hidden-tag">Hidden</span>
						{/if}
					</li>
				{/each}
			</ul>
		</section>

		<section class="card" aria-labelledby="sprites-heading">
			<h2 id="sprites-heading">Sprites</h2>
			<SpriteSwitcher name={pokemon.name} sprites={pokemon.sprites} />
		</section>

		<section class="card" aria-labelledby="moves-heading">
			<h2 id="moves-heading">Example moves</h2>
			<ul class="moves">
				{#each exampleMoves as move (move.move.name)}
					<li>{toTitleCase(move.move.name)}</li>
				{/each}
			</ul>
		</section>

		{#if evolutionStages.length > 1}
			<section class="card evolution-card" aria-labelledby="evolution-heading">
				<h2 id="evolution-heading">Evolution chain</h2>
				<EvolutionChain currentName={pokemon.name} sprites={stageSprites} stages={evolutionStages} />
			</section>
		{/if}
	</div>
</div>

<style>
	.detail-page {
		max-width: 1000px;
		margin: 0 auto;
		padding-bottom: 3rem;
	}

	.hero {
		padding: 1.25rem 1.25rem 2rem;
		background:
			radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--hero-color) 22%, transparent), transparent 65%),
			var(--surface-sunken);
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		text-decoration: none;
		color: var(--text-secondary);
		font-weight: 600;
		font-size: 0.875rem;
		margin-bottom: 1rem;
	}

	.back-link:hover {
		color: var(--text-primary);
	}

	.hero-content {
		display: flex;
		align-items: center;
		gap: 2rem;
		flex-wrap: wrap;
		justify-content: center;
		text-align: center;
	}

	@media (min-width: 640px) {
		.hero-content {
			text-align: left;
			justify-content: flex-start;
		}
	}

	.artwork {
		width: 240px;
		height: 240px;
		flex-shrink: 0;
	}

	.heading {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		align-items: center;
	}

	@media (min-width: 640px) {
		.heading {
			align-items: flex-start;
		}
	}

	.heading-row {
		display: flex;
		align-items: center;
		gap: 1rem;
		width: 100%;
		justify-content: center;
	}

	@media (min-width: 640px) {
		.heading-row {
			justify-content: space-between;
		}
	}

	.dex-number {
		margin: 0;
		font-weight: 700;
		color: var(--text-tertiary);
		font-variant-numeric: tabular-nums;
	}

	h1 {
		margin: 0;
		font-size: 2rem;
		font-weight: 800;
	}

	.types {
		display: flex;
		gap: 0.5rem;
	}

	.flavor-text {
		max-width: 32rem;
		color: var(--text-secondary);
		margin: 0;
	}

	.metrics {
		display: flex;
		gap: 1.5rem;
	}

	.metric-label {
		display: block;
		font-size: 0.75rem;
		color: var(--text-tertiary);
		font-weight: 600;
	}

	.metric-value {
		display: block;
		font-size: 1.125rem;
		font-weight: 700;
	}

	.content-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 1rem;
		padding: 1.5rem 1.25rem 0;
	}

	.card {
		background: var(--surface);
		border-radius: 1rem;
		padding: 1.25rem;
		box-shadow: var(--shadow-sm);
	}

	.card h2 {
		margin: 0 0 1rem;
		font-size: 1rem;
	}

	.evolution-card {
		grid-column: 1 / -1;
	}

	.stats-list {
		display: flex;
		flex-direction: column;
		gap: 0.625rem;
	}

	.stats-total {
		margin: 1rem 0 0;
		text-align: right;
		color: var(--text-secondary);
	}

	.abilities,
	.moves {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.moves {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
	}

	.hidden-tag {
		margin-left: 0.5rem;
		font-size: 0.6875rem;
		font-weight: 700;
		color: var(--brand-strong);
		background: color-mix(in srgb, var(--brand) 14%, transparent);
		padding: 0.125rem 0.5rem;
		border-radius: 999px;
	}
</style>
