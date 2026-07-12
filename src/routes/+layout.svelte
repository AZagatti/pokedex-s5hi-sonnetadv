<script lang="ts">
  import "./layout.css";
  import favicon from "$lib/assets/favicon.svg";
  import SiteHeader from "$lib/components/site-header.svelte";

  let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="flex min-h-screen flex-col">
  <SiteHeader />
  <main class="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
    {@render children()}
  </main>
  <footer
    class="border-t border-slate-200 py-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400"
  >
    <p>
      Data from <a
        href="https://pokeapi.co"
        target="_blank"
        rel="noreferrer"
        class="underline underline-offset-2 hover:text-slate-700 dark:hover:text-slate-200">PokéAPI</a
      >. Not affiliated with Nintendo, Game Freak, or The Pokémon Company.
    </p>
  </footer>
</div>
