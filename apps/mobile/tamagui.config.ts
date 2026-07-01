import { defaultConfig } from "@tamagui/config/v4";
import { createTamagui } from "tamagui";

/**
 * Design system. We start from Tamagui's v4 default config (tokens, animations,
 * media queries) and layer a focused, slightly warm dark identity on top so the
 * app doesn't read as a default template.
 */
export const config = createTamagui({
  ...defaultConfig,
  themes: {
    ...defaultConfig.themes,
    dark: {
      ...defaultConfig.themes.dark,
      background: "#0B0B0F",
      backgroundHover: "#15151C",
      backgroundPress: "#1C1C26",
      backgroundFocus: "#15151C",
      color: "#ECECF1",
      colorHover: "#FFFFFF",
      borderColor: "#23232E",
      // Accent used for the send button, active model, streaming caret.
      accent: "#7C5CFF",
    },
  },
  settings: {
    ...defaultConfig.settings,
    defaultFont: "body",
    fastSchemeChange: true,
  },
});

export type AppConfig = typeof config;

declare module "tamagui" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface TamaguiCustomConfig extends AppConfig {}
}

export default config;
