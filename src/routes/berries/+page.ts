import { getBerry, getBerryList, getItem } from "$lib/api/client";

import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ fetch }) => {
  const list = await getBerryList(fetch, 100, 0);
  const berries = await Promise.all(
    list.results.map(async (entry) => {
      const berry = await getBerry(fetch, entry.name);
      const item = await getItem(fetch, berry.item.name).catch(() => null);
      return { berry, sprite: item?.sprites.default ?? null };
    })
  );
  return { berries };
};
