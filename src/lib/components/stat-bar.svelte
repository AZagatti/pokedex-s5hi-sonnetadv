<script lang="ts">
	import { STAT_MAX } from '$lib/utils/pokemon';

	interface Props {
		label: string;
		value: number;
		color: string;
	}

	const { label, value, color }: Props = $props();
	const percent = $derived(Math.min(100, Math.round((value / STAT_MAX) * 100)));

	let mounted = $state(false);
	$effect(() => {
		const frame = requestAnimationFrame(() => {
			mounted = true;
		});
		return () => cancelAnimationFrame(frame);
	});
</script>

<div class="stat-row">
	<span class="label">{label}</span>
	<span class="value">{value}</span>
	<div class="track" role="progressbar" aria-label={label} aria-valuemax={STAT_MAX} aria-valuemin={0} aria-valuenow={value}>
		<div class="fill" style:width="{mounted ? percent : 0}%" style:background={color}></div>
	</div>
</div>

<style>
	.stat-row {
		display: grid;
		grid-template-columns: 6rem 2.5rem 1fr;
		align-items: center;
		gap: 0.75rem;
	}

	.label {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-secondary);
	}

	.value {
		font-size: 0.8125rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
		text-align: right;
	}

	.track {
		height: 0.5rem;
		border-radius: 999px;
		background: var(--surface-sunken);
		overflow: hidden;
	}

	.fill {
		height: 100%;
		border-radius: 999px;
		transition: width 700ms var(--ease-out-quint);
	}

	@media (prefers-reduced-motion: reduce) {
		.fill {
			transition: none;
		}
	}
</style>
