import { describe, expect, it } from "vitest";

import { themeStore } from "./theme.svelte";

describe("theme store", () => {
  it("defaults to light in a non-browser test environment", () => {
    expect(themeStore.current).toBe("light");
  });

  it("toggles between light and dark", () => {
    const initial = themeStore.current;
    themeStore.toggle();
    expect(themeStore.current).not.toBe(initial);
    themeStore.toggle();
    expect(themeStore.current).toBe(initial);
  });
});
