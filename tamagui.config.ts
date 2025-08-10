import { createTamagui } from "tamagui";
import { config as defaultConfig } from "@tamagui/config";

const customConfig = createTamagui({
  ...defaultConfig,

  theme: {
    light: {
      background: "#ffffff",
      colorSuccess: "#28a745",
      colorMedium: "#6c757d",
    },
    dark: {
      background: "#000000",
      colorSuccess: "#28a745",
      colorMedium: "#adb5bd",
    },
  },

  tokens: {
    color: {
      background: "#ffffff",
      colorSuccess: "#28a745",
      colorMedium: "#6c757d",
    },
    space: {
      0: 0,
      1: 4,
      2: 8,
      3: 12,
      4: 16,
      5: 20,
      6: 24,
      8: 32,
      10: 40,
      true: 16, // ✅ domyślny spacing (np. odpowiada "$4")
    },
    size: {
      0: 0,
      1: 4,
      2: 8,
      3: 12,
      4: 16,
      5: 20,
      6: 24,
      8: 32,
      10: 40,
      true: 16, // ✅ domyślny rozmiar (np. odpowiada "$4")
    },
    radius: {
      0: 0,
      1: 4,
      2: 8,
      3: 12,
      4: 16,
    },
    zIndex: {
      0: 0,
      1: 1,
      2: 5,
      3: 10,
    },
  },
});

export type AppConfig = typeof customConfig;
export default customConfig;
