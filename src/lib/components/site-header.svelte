<script lang="ts">
  import { Heart, Menu, Moon, Sun, X } from "lucide-svelte";
  import { page } from "$app/state";
  import { themeStore } from "$lib/stores/theme.svelte";

  let mobileOpen = $state(false);

  const links = [
    { href: "/", label: "Pokédex" },
    { href: "/berries", label: "Berries" },
    { href: "/favorites", label: "Favorites" },
  ];

  const isActive = (href: string): boolean =>
    href === "/" ? page.url.pathname === "/" : page.url.pathname.startsWith(href);
</script>

<header
  class="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80"
>
  <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
    <a
      href="/"
      class="flex items-center gap-2 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white"
    >
      <span
        class="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-600 text-white shadow-sm"
        aria-hidden="true"
      >
        <span class="block h-3 w-3 rounded-full border-2 border-white bg-white"></span>
      </span>
      Pokédex
    </a>

    <nav class="hidden items-center gap-1 sm:flex" aria-label="Primary">
      {#each links as link (link.href)}
        <a
          href={link.href}
          class="rounded-full px-4 py-2 text-sm font-medium transition-colors {isActive(link.href)
            ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}"
          aria-current={isActive(link.href) ? "page" : undefined}
        >
          {link.label}
        </a>
      {/each}
    </nav>

    <div class="flex items-center gap-2">
      <a
        href="/favorites"
        class="rounded-full p-2 text-slate-600 hover:bg-slate-100 sm:hidden dark:text-slate-300 dark:hover:bg-slate-800"
        aria-label="Favorites"
      >
        <Heart size={20} />
      </a>
      <button
        type="button"
        class="rounded-full p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        aria-label={themeStore.current === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        onclick={() => themeStore.toggle()}
      >
        {#if themeStore.current === "dark"}
          <Sun size={20} />
        {:else}
          <Moon size={20} />
        {/if}
      </button>
      <button
        type="button"
        class="rounded-full p-2 text-slate-600 hover:bg-slate-100 sm:hidden dark:text-slate-300 dark:hover:bg-slate-800"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileOpen}
        aria-controls="mobile-nav"
        onclick={() => (mobileOpen = !mobileOpen)}
      >
        {#if mobileOpen}
          <X size={20} />
        {:else}
          <Menu size={20} />
        {/if}
      </button>
    </div>
  </div>

  {#if mobileOpen}
    <nav
      id="mobile-nav"
      class="flex flex-col gap-1 border-t border-slate-200 px-4 py-3 sm:hidden dark:border-slate-800"
      aria-label="Primary"
    >
      {#each links as link (link.href)}
        <a
          href={link.href}
          class="rounded-lg px-3 py-2 text-sm font-medium {isActive(link.href)
            ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}"
          aria-current={isActive(link.href) ? "page" : undefined}
          onclick={() => (mobileOpen = false)}
        >
          {link.label}
        </a>
      {/each}
    </nav>
  {/if}
</header>
