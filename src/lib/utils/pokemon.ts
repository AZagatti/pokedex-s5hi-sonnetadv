export const idFromResourceUrl = (url: string): number => {
  const match = /\/(?<id>\d+)\/?$/u.exec(url);
  if (!match?.groups) {
    throw new Error(`Could not parse id from resource url: ${url}`);
  }
  return Number(match.groups.id);
};

export const TYPE_COLORS: Record<string, string> = {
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

const relativeLuminance = (hex: string): number => {
  const value = hex.replace("#", "");
  const channels = [0, 2, 4].map((offset) => {
    const srgb = Number.parseInt(value.slice(offset, offset + 2), 16) / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  const [r, g, b] = channels;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrastRatio = (hexA: string, hexB: string): number => {
  const luminanceA = relativeLuminance(hexA) + 0.05;
  const luminanceB = relativeLuminance(hexB) + 0.05;
  return luminanceA > luminanceB
    ? luminanceA / luminanceB
    : luminanceB / luminanceA;
};

const DARK_TEXT = "#111827";
const LIGHT_TEXT = "#ffffff";

export const typeTextColor = (type: string): string => {
  const background = TYPE_COLORS[type] ?? TYPE_COLORS.normal;
  const darkContrast = contrastRatio(background, DARK_TEXT);
  const lightContrast = contrastRatio(background, LIGHT_TEXT);
  return darkContrast >= lightContrast ? DARK_TEXT : LIGHT_TEXT;
};
