import { expect, test } from "@playwright/test";

test.describe("Pokédex list", () => {
  test("loads and shows Pokémon cards", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Bulbasaur" })
    ).toBeVisible();
    await expect(page.getByText(/\d+ Pokémon found/u)).toBeVisible();
  });

  test("search filters the visible cards", async ({ page }) => {
    await page.goto("/");
    await page.getByPlaceholder("Search Pokémon by name…").fill("charizard");
    await expect(
      page.getByRole("heading", { exact: true, name: "Charizard" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Bulbasaur" })
    ).not.toBeVisible();
  });

  test("shows an empty state for a query with no matches", async ({ page }) => {
    await page.goto("/");
    await page.getByPlaceholder("Search Pokémon by name…").fill("zzzznotreal");
    await expect(page.getByText("No Pokémon match your filters")).toBeVisible();
  });

  test("filtering by type narrows the results", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { exact: true, name: "Fire" }).click();
    await expect(
      page.getByRole("heading", { name: "Charmander" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Squirtle" })
    ).not.toBeVisible();
  });
});

test.describe("Pokémon detail", () => {
  test("navigates from the list to a detail page and back", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("heading", { name: "Bulbasaur" }).click();
    await expect(page).toHaveURL(/\/pokemon\/bulbasaur$/u);
    await expect(
      page.getByRole("heading", { level: 1, name: "Bulbasaur" })
    ).toBeVisible();
    await expect(page.getByText("Base stats")).toBeVisible();

    await page.getByRole("link", { name: "Back to Pokédex" }).click();
    await expect(page).toHaveURL(/\/$/u);
  });

  test("shows a 404 page for an unknown Pokémon", async ({ page }) => {
    const response = await page.goto("/pokemon/not-a-real-pokemon");
    expect(response?.status()).toBe(404);
    await expect(page.getByText("Pokémon not found")).toBeVisible();
  });
});

test.describe("Favorites", () => {
  test("favoriting a Pokémon persists across reload and shows on the favorites page", async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .getByRole("button", { name: "Add bulbasaur to favorites" })
      .click();
    await expect(
      page.getByRole("button", { name: "Remove bulbasaur from favorites" })
    ).toBeVisible();

    await page.reload();
    await expect(
      page.getByRole("button", { name: "Remove bulbasaur from favorites" })
    ).toBeVisible();

    await page
      .getByRole("navigation")
      .getByRole("link", { exact: true, name: "Favorites" })
      .click();
    await expect(page).toHaveURL(/\/favorites$/u);
    await expect(
      page.getByRole("heading", { name: "Bulbasaur" })
    ).toBeVisible();

    await page
      .getByRole("button", { name: "Remove bulbasaur from favorites" })
      .click();
    await expect(page.getByText("No favorites yet")).toBeVisible();
  });
});

test.describe("Berries", () => {
  test("navigates from the berries list to a detail page", async ({ page }) => {
    await page.goto("/berries");
    await expect(
      page.getByRole("heading", { name: "Cheri Berry" })
    ).toBeVisible();

    await page.getByRole("heading", { name: "Cheri Berry" }).click();
    await expect(page).toHaveURL(/\/berries\/cheri$/u);
    await expect(page.getByText("Soft firmness")).toBeVisible();
  });
});

test.describe("Theme", () => {
  test("toggles between light and dark theme", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    const initialTheme = await html.getAttribute("data-theme");

    await page
      .getByRole("button", { name: /Switch to (?<mode>dark|light) theme/u })
      .click();
    await expect(html).not.toHaveAttribute("data-theme", initialTheme ?? "");
  });
});
