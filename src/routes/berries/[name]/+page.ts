import { getBerry, getItem } from "$lib/api/client";
import { error } from "@sveltejs/kit";

import type { PageLoad } from "./$types";

export const prerender = false;

export const load: PageLoad = async ({ fetch, params }) => {
  let berry: Awaited<ReturnType<typeof getBerry>>;
  try {
    berry = await getBerry(fetch, params.name);
  } catch {
    error(404, `Berry "${params.name}" not found`);
  }

  const item = await getItem(fetch, berry.item.name).catch(() => null);

  return { berry, sprite: item?.sprites.default ?? null };
};
