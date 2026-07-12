<script lang="ts">
  import { page } from "$app/state";
</script>

<svelte:head>
  <title>{page.status} — Pokédex</title>
</svelte:head>

<div class="flex flex-col items-center justify-center gap-6 py-24 text-center">
  <div
    class="relative h-28 w-28 overflow-hidden rounded-full border-4 border-slate-900 shadow-lg dark:border-slate-100"
    aria-hidden="true"
  >
    <div class="absolute inset-0 bg-red-500"></div>
    <div class="absolute inset-x-0 bottom-0 h-1/2 bg-white dark:bg-slate-100"></div>
    <div class="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-slate-900 dark:bg-slate-900"></div>
    <div
      class="absolute top-1/2 left-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-slate-900 bg-white"
    ></div>
  </div>

  <div class="space-y-2">
    <h1 class="font-display text-4xl font-bold text-slate-900 dark:text-white">{page.status}</h1>
    <p class="text-slate-600 dark:text-slate-400">
      {page.error?.message ?? "This Pokémon fled before we could find this page."}
    </p>
  </div>

  <a
    href="/"
    class="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105 dark:bg-white dark:text-slate-900"
  >
    Back to the Pokédex
  </a>
</div>
