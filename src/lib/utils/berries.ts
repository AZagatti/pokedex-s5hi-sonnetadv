export const FLAVOR_COLORS: Record<string, string> = {
  bitter: "#5a9c4e",
  dry: "#e0a83f",
  sour: "#d8cf3f",
  spicy: "#e0563f",
  sweet: "#e35ba3",
};

export const flavorColor = (flavor: string): string =>
  FLAVOR_COLORS[flavor] ?? "#94a3b8";
