<script lang="ts">
  import { Heart } from "lucide-svelte";
  import { fetchPokemon } from "$lib/api/pokemon";
  import type { Pokemon } from "$lib/api/schemas";
  import { favoritesStore } from "$lib/stores/favorites.svelte";
  import { formatDexNumber, formatPokemonName } from "$lib/utils/format";
  import TypeBadge from "./type-badge.svelte";

  interface Props {
    name: string;
    onDetail?: (pokemon: Pokemon) => void;
  }

  const { name, onDetail }: Props = $props();

  let detail = $state<Pokemon | null>(null);
  let failed = $state(false);

  $effect(() => {
    let cancelled = false;
    detail = null;
    failed = false;

    const load = async () => {
      try {
        const result = await fetchPokemon(name);
        if (cancelled) {
          return;
        }
        detail = result;
        onDetail?.(result);
      } catch {
        if (!cancelled) {
          failed = true;
        }
      }
    };
    load();

    return () => {
      cancelled = true;
    };
  });

  const isFavorite = $derived(favoritesStore.has(name));

  const toggleFavorite = (event: MouseEvent): void => {
    event.preventDefault();
    event.stopPropagation();
    favoritesStore.toggle(name);
  };
</script>

<a
  href="/pokemon/{name}"
  class="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
>
  <button
    type="button"
    class="absolute top-3 right-3 z-10 rounded-full bg-white/80 p-1.5 text-slate-400 transition-colors hover:text-red-500 dark:bg-slate-900/80 dark:text-slate-500"
    aria-label={isFavorite ? `Remove ${formatPokemonName(name)} from favorites` : `Add ${formatPokemonName(name)} to favorites`}
    aria-pressed={isFavorite}
    onclick={toggleFavorite}
  >
    <Heart size={18} fill={isFavorite ? "currentColor" : "none"} class={isFavorite ? "text-red-500" : ""} />
  </button>

  {#if detail}
    <span class="text-xs font-semibold text-slate-400 dark:text-slate-500">{formatDexNumber(detail.id)}</span>
    <div class="flex flex-1 items-center justify-center py-2">
      <img
        src={detail.sprites.other["official-artwork"].front_default ?? detail.sprites.front_default ?? ""}
        alt={formatPokemonName(name)}
        loading="lazy"
        width="96"
        height="96"
        class="h-24 w-24 object-contain transition-transform duration-200 group-hover:scale-110"
      />
    </div>
    <h2 class="text-center font-display text-sm font-semibold text-slate-900 dark:text-white">
      {formatPokemonName(name)}
    </h2>
    <div class="mt-2 flex flex-wrap justify-center gap-1">
      {#each detail.types as t (t.type.name)}
        <TypeBadge type={t.type.name} size="sm" />
      {/each}
    </div>
  {:else if failed}
    <div class="flex flex-1 flex-col items-center justify-center gap-2 py-6 text-center">
      <p class="text-xs text-slate-400">Couldn't load {formatPokemonName(name)}</p>
    </div>
  {:else}
    <div class="animate-pulse" aria-hidden="true">
      <div class="h-3 w-10 rounded bg-slate-200 dark:bg-slate-800"></div>
      <div class="mx-auto my-4 h-24 w-24 rounded-full bg-slate-200 dark:bg-slate-800"></div>
      <div class="mx-auto h-4 w-20 rounded bg-slate-200 dark:bg-slate-800"></div>
      <div class="mx-auto mt-2 h-5 w-14 rounded-full bg-slate-200 dark:bg-slate-800"></div>
    </div>
    <span class="sr-only">Loading {formatPokemonName(name)}…</span>
  {/if}
</a>
