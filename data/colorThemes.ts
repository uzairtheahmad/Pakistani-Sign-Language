export type ColorTheme = {
  id: string;
  name: string;
  description: string;
  /** Used in light mode. */
  accent: string;
  /** Lighter variant: the light-mode accents do not carry enough contrast on near-black. */
  accentDark: string;
};

export const colorThemes: ColorTheme[] = [
  {
    id: "orange",
    name: "Warm Orange",
    description: "Warm and energetic, easy to spot against the plain surface.",
    accent: "#C2410C",
    accentDark: "#FB923C",
  },
  {
    id: "calmBlue",
    name: "Calm Blue",
    description: "Cool and steady, the least attention-grabbing of the four.",
    accent: "#1D4ED8",
    accentDark: "#60A5FA",
  },
  {
    id: "softGreen",
    name: "Soft Green",
    description: "The default. Reads as progress without shouting.",
    accent: "#0A8F4C",
    accentDark: "#34D399",
  },
  {
    id: "lavender",
    name: "Lavender Comfort",
    description: "Softer and quieter, a gentler signal for longer sessions.",
    accent: "#6D28D9",
    accentDark: "#A78BFA",
  },
];

export const DEFAULT_THEME_ID = "softGreen";

export function getColorTheme(id: string | undefined): ColorTheme {
  return (
    colorThemes.find((theme) => theme.id === id) ??
    colorThemes.find((theme) => theme.id === DEFAULT_THEME_ID)!
  );
}
