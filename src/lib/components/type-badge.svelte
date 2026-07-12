<script lang="ts">
  import { TYPE_COLORS, typeTextColor } from "$lib/utils/pokemon";
  import { capitalize } from "$lib/utils/format";

  interface Props {
    type: string;
    size?: "sm" | "md";
  }

  const { type, size = "md" }: Props = $props();
  const background = $derived(TYPE_COLORS[type] ?? TYPE_COLORS.normal);
  const color = $derived(typeTextColor(type));
</script>

<span
  class="inline-flex items-center rounded-full font-semibold tracking-wide uppercase {size === 'sm'
    ? 'px-2 py-0.5 text-[10px]'
    : 'px-3 py-1 text-xs'}"
  style="background-color: {background}; color: {color};"
>
  {capitalize(type)}
</span>
