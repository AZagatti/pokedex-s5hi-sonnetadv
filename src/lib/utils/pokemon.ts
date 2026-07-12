const TRAILING_ID_PATTERN = /\/(?<id>\d+)\/?$/u;

export const idFromUrl = (url: string): number => {
  const match = url.match(TRAILING_ID_PATTERN);
  return match?.groups?.id ? Number(match.groups.id) : 0;
};

export const paddedId = (id: number): string =>
  `#${String(id).padStart(4, "0")}`;

export const toTitleCase = (value: string): string =>
  value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export const STAT_LABELS: Record<string, string> = {
  attack: "Attack",
  defense: "Defense",
  hp: "HP",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
};

export const STAT_MAX = 255;

export const GENERATIONS = [
  { id: 1, label: "Gen I" },
  { id: 2, label: "Gen II" },
  { id: 3, label: "Gen III" },
  { id: 4, label: "Gen IV" },
  { id: 5, label: "Gen V" },
  { id: 6, label: "Gen VI" },
  { id: 7, label: "Gen VII" },
  { id: 8, label: "Gen VIII" },
  { id: 9, label: "Gen IX" },
];

export const POKEMON_TYPES = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
] as const;

export type PokemonType = (typeof POKEMON_TYPES)[number];

export const TYPE_COLORS: Record<PokemonType, string> = {
  bug: "#A6B91A",
  dark: "#705746",
  dragon: "#6F35FC",
  electric: "#F7D02C",
  fairy: "#D685AD",
  fighting: "#C22E28",
  fire: "#EE8130",
  flying: "#A98FF3",
  ghost: "#735797",
  grass: "#7AC74C",
  ground: "#E2BF65",
  ice: "#96D9D6",
  normal: "#A8A77A",
  poison: "#A33EA1",
  psychic: "#F95587",
  rock: "#B6A136",
  steel: "#B7B7CE",
  water: "#6390F0",
};

export const typeColor = (type: string): string =>
  TYPE_COLORS[type as PokemonType] ?? "#68A090";

const channelLuminance = (channel: number): number => {
  const normalized = channel / 255;
  return normalized <= 0.03928
    ? normalized / 12.92
    : ((normalized + 0.055) / 1.055) ** 2.4;
};

const relativeLuminance = (hex: string): number => {
  const r = Number.parseInt(hex.slice(1, 3), 16);
  const g = Number.parseInt(hex.slice(3, 5), 16);
  const b = Number.parseInt(hex.slice(5, 7), 16);
  return (
    0.2126 * channelLuminance(r) +
    0.7152 * channelLuminance(g) +
    0.0722 * channelLuminance(b)
  );
};

const contrastRatio = (lum1: number, lum2: number): number => {
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (lighter + 0.05) / (darker + 0.05);
};

/** Picks whichever of black/white text yields higher WCAG contrast against a type's badge color. */
export const typeTextColor = (type: string): string => {
  const backgroundLuminance = relativeLuminance(typeColor(type));
  const contrastWithWhite = contrastRatio(backgroundLuminance, 1);
  const contrastWithBlack = contrastRatio(backgroundLuminance, 0);
  return contrastWithBlack > contrastWithWhite ? "#14141a" : "#ffffff";
};

export const statTotal = (stats: { base_stat: number }[]): number =>
  stats.reduce((sum, stat) => sum + stat.base_stat, 0);
