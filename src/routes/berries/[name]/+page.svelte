<script lang="ts">
	import { base } from '$app/paths';
	import PokemonImage from '$lib/components/pokemon-image.svelte';
	import { flavorColor } from '$lib/utils/berries';
	import { toTitleCase } from '$lib/utils/pokemon';
	import { ArrowLeft } from 'lucide-svelte';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	const berry = $derived(data.berry);
	const sprite = $derived(data.sprite);
	const activeFlavors = $derived(berry.flavors.filter((flavor) => flavor.potency > 0));
</script>

<svelte:head>
	<title>{toTitleCase(berry.name)} Berry — Pokédex</title>
</svelte:head>

<div class="detail-page">
	<a class="back-link" href={`${base}/berries`}>
		<ArrowLeft aria-hidden="true" size={18} />
		Back to berries
	</a>

	<div class="hero">
		<div class="art">
			<PokemonImage alt={toTitleCase(berry.name)} priority size={128} src={sprite} />
		</div>
		<h1>{toTitleCase(berry.name)} Berry</h1>
		<p class="firmness">{toTitleCase(berry.firmness.name)} firmness</p>
	</div>

	<div class="content-grid">
		<section class="card" aria-labelledby="flavors-heading">
			<h2 id="flavors-heading">Flavors</h2>
			{#if activeFlavors.length > 0}
				<ul class="flavors">
					{#each activeFlavors as flavor (flavor.flavor.name)}
						<li>
							<span class="flavor-name" style:color={flavorColor(flavor.flavor.name)}>
								{toTitleCase(flavor.flavor.name)}
							</span>
							<div class="flavor-track">
								<div
									class="flavor-fill"
									style:background={flavorColor(flavor.flavor.name)}
									style:width="{(flavor.potency / 40) * 100}%"
								></div>
							</div>
							<span class="flavor-value">{flavor.potency}</span>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="muted">This berry has no notable flavor.</p>
			{/if}
		</section>

		<section class="card" aria-labelledby="growth-heading">
			<h2 id="growth-heading">Growth</h2>
			<dl class="stat-list">
				<div><dt>Growth time</dt><dd>{berry.growth_time} h / stage</dd></div>
				<div><dt>Max harvest</dt><dd>{berry.max_harvest}</dd></div>
				<div><dt>Size</dt><dd>{berry.size} mm</dd></div>
				<div><dt>Smoothness</dt><dd>{berry.smoothness}</dd></div>
				<div><dt>Soil dryness</dt><dd>{berry.soil_dryness}</dd></div>
			</dl>
		</section>

		<section class="card" aria-labelledby="gift-heading">
			<h2 id="gift-heading">Natural Gift</h2>
			<dl class="stat-list">
				<div><dt>Power</dt><dd>{berry.natural_gift_power}</dd></div>
				<div><dt>Type</dt><dd>{toTitleCase(berry.natural_gift_type.name)}</dd></div>
			</dl>
		</section>
	</div>
</div>

<style>
	.detail-page {
		max-width: 800px;
		margin: 0 auto;
		padding: 1.25rem 1.25rem 3rem;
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

	.hero {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 0.25rem;
		padding: 1.5rem 0 2rem;
	}

	.art {
		width: 128px;
		height: 128px;
		margin-bottom: 0.5rem;
	}

	h1 {
		margin: 0;
		font-size: 1.75rem;
		font-weight: 800;
	}

	.firmness {
		margin: 0;
		color: var(--text-secondary);
	}

	.content-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
		gap: 1rem;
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

	.flavors {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.flavors li {
		display: grid;
		grid-template-columns: 4.5rem 1fr 2rem;
		align-items: center;
		gap: 0.625rem;
	}

	.flavor-name {
		font-size: 0.8125rem;
		font-weight: 700;
	}

	.flavor-track {
		height: 0.5rem;
		border-radius: 999px;
		background: var(--surface-sunken);
		overflow: hidden;
	}

	.flavor-fill {
		height: 100%;
		border-radius: 999px;
		transition: width 500ms var(--ease-out-quint);
	}

	@media (prefers-reduced-motion: reduce) {
		.flavor-fill {
			transition: none;
		}
	}

	.flavor-value {
		text-align: right;
		font-size: 0.8125rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.muted {
		color: var(--text-tertiary);
		margin: 0;
	}

	.stat-list {
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.625rem;
	}

	.stat-list div {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
	}

	.stat-list dt {
		color: var(--text-secondary);
		font-size: 0.875rem;
	}

	.stat-list dd {
		margin: 0;
		font-weight: 700;
	}
</style>
