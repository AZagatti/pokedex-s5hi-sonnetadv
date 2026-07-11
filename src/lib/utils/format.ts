export const formatDexNumber = (id: number): string =>
  `#${String(id).padStart(4, "0")}`;

export const capitalize = (value: string): string =>
  value.length === 0 ? value : `${value[0].toUpperCase()}${value.slice(1)}`;

export const formatPokemonName = (value: string): string =>
  value
    .split("-")
    .map((part) => capitalize(part))
    .join(" ");
