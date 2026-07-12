<script lang="ts">
	import { base } from '$app/paths';
	import PokemonImage from '$lib/components/pokemon-image.svelte';
	import type { EvolutionStage } from '$lib/utils/evolution';
	import { toTitleCase } from '$lib/utils/pokemon';
	import { ChevronRight } from 'lucide-svelte';

	interface Props {
		stages: EvolutionStage[];
		sprites: Record<string, string | null>;
		currentName: string;
	}

	const { stages, sprites, currentName }: Props = $props();
</script>

{#if stages.length > 1}
	<div class="evolution-chain">
		{#each stages as stage, stageIndex (stageIndex)}
			{#if stageIndex > 0}
				<ChevronRight aria-hidden="true" class="arrow" size={20} />
			{/if}
			<div class="stage">
				{#each stage as node (node.name)}
					<a class="node" class:current={node.name === currentName} href={`${base}/pokemon/${node.name}`}>
						<PokemonImage alt={toTitleCase(node.name)} size={64} src={sprites[node.name] ?? null} />
						<span class="name">{toTitleCase(node.name)}</span>
						{#if node.minLevel}
							<span class="level">Lv. {node.minLevel}</span>
						{/if}
					</a>
				{/each}
			</div>
		{/each}
	</div>
{/if}

<style>
	.evolution-chain {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.5rem;
		justify-content: center;
	}

	.evolution-chain :global(.arrow) {
		color: var(--text-tertiary);
		flex-shrink: 0;
	}

	.stage {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.node {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.125rem;
		padding: 0.5rem 0.75rem;
		border-radius: 0.75rem;
		text-decoration: none;
		color: var(--text-primary);
		background: var(--surface-raised);
		transition: transform 150ms ease, box-shadow 150ms ease;
	}

	.node:hover {
		transform: translateY(-2px);
		box-shadow: var(--shadow-sm);
	}

	.node.current {
		box-shadow: 0 0 0 2px var(--brand);
	}

	.name {
		font-size: 0.8125rem;
		font-weight: 700;
	}

	.level {
		font-size: 0.6875rem;
		color: var(--text-tertiary);
	}
</style>
