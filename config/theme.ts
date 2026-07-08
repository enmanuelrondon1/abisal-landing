export type ThemeConfig = {
  colors: {
    abyss950: string;
    abyss900: string;
    abyss800: string;
    abyss700: string;
    accent: string;
    accentDim: string;
    cream: string;
    creamDim: string;
    metal: string;
  };
  fonts: {
    display: string;
    body: string;
    mono: string;
  };
};

export const theme: ThemeConfig = {
  colors: {
    abyss950: "#060B0E",
    abyss900: "#0A1418",
    abyss800: "#112024",
    abyss700: "#1A2E33",
    accent: "#5EEAD4",
    accentDim: "#2D6E64",
    cream: "#E8E4D9",
    creamDim: "#9A968B",
    metal: "#8A8F94",
  },
  fonts: {
    display: "var(--font-display)",
    body: "var(--font-body)",
    mono: "var(--font-mono)",
  },
};