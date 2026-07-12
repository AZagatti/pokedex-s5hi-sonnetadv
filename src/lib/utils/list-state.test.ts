import { setTimeout as delay } from "node:timers/promises";

import { describe, expect, it } from "vitest";

import { mapWithConcurrency } from "./list-state";

describe(mapWithConcurrency, () => {
  it("maps every item and preserves order regardless of resolution timing", async () => {
    const items = [30, 10, 20, 5, 25];
    const results = await mapWithConcurrency(items, 2, async (ms) => {
      await delay(ms);
      return ms * 2;
    });
    expect(results).toStrictEqual([60, 20, 40, 10, 50]);
  });

  it("never runs more than `limit` mappers concurrently", async () => {
    let active = 0;
    let maxActive = 0;
    const items = Array.from({ length: 10 }, (_, i) => i);

    await mapWithConcurrency(items, 3, async (item) => {
      active += 1;
      maxActive = Math.max(maxActive, active);
      await delay(5);
      active -= 1;
      return item;
    });

    expect(maxActive).toBeLessThanOrEqual(3);
  });

  it("returns an empty array for an empty input", async () => {
    const results = await mapWithConcurrency([], 5, (item) =>
      Promise.resolve(item)
    );
    expect(results).toStrictEqual([]);
  });
});
