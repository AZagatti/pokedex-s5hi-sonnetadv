<script lang="ts">
	import { Volume2 } from 'lucide-svelte';

	interface Props {
		src: string | null;
		name: string;
	}

	const { src, name }: Props = $props();
	let playing = $state(false);
	let audio: HTMLAudioElement | undefined;

	const play = async () => {
		if (!src) {
			return;
		}
		if (!audio) {
			audio = new Audio(src);
			audio.addEventListener('ended', () => {
				playing = false;
			});
		}
		playing = true;
		audio.currentTime = 0;
		try {
			await audio.play();
		} catch {
			playing = false;
		}
	};
</script>

{#if src}
	<button aria-label="Play cry for {name}" class="cry-button" class:playing onclick={play} type="button">
		<Volume2 aria-hidden="true" size={18} />
		Play cry
	</button>
{/if}

<style>
	.cry-button {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem 1rem;
		border-radius: 999px;
		border: none;
		background: var(--surface-raised);
		color: var(--text-primary);
		font-weight: 600;
		font-size: 0.875rem;
		cursor: pointer;
		transition: transform 150ms ease, background-color 150ms ease;
	}

	.cry-button:hover {
		background: color-mix(in srgb, var(--brand) 12%, var(--surface-raised));
	}

	.cry-button:active {
		transform: scale(0.96);
	}

	.cry-button.playing :global(svg) {
		color: var(--brand);
	}
</style>
