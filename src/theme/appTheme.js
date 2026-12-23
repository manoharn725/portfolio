import { theme as antdTheme } from "antd";

export const themePalettes = {
  light: {
    background: "#F8FAFC",
    surface: "#FFFFFF",
    surfaceMuted: "#EEF1F7",
    textPrimary: "#1F2937",
    textSecondary: "#596579",
    border: "#E2E8F0",
    primary: "#FFC107",
    primaryLight: "#FFE207",
    primaryDark: "#FFA007",
    primaryContrast: "#212529",
    secondary: "#C2413A",
    secondaryLight: "#FF9B94",
    secondaryDark: "#9F332D",
    tertiary: "#117A8B",
    tertiaryLight: "#4ED4E5",
    tertiaryDark: "#0B5965",
    error: "#B42318",
    errorContrast: "#FFFFFF",
  },
  dark: {
    background: "#111318",
    surface: "#1B1F27",
    surfaceMuted: "#252A34",
    textPrimary: "#F3F4F6",
    textSecondary: "#A1A1AA",
    border: "#343A46",
    primary: "#FFC107",
    primaryLight: "#FFE207",
    primaryDark: "#FFA007",
    primaryContrast: "#212529",
    secondary: "#FF8A80",
    secondaryLight: "#FFB4AE",
    secondaryDark: "#E0756D",
    tertiary: "#4ED4E5",
    tertiaryLight: "#8CE8F1",
    tertiaryDark: "#17A2B8",
    error: "#FDA4AF",
    errorContrast: "#311015",
  },
};

export const paletteTokens = [
  { name: "Background", token: "background", text: "textPrimary" },
  { name: "Surface", token: "surface", text: "textPrimary" },
  { name: "Muted surface", token: "surfaceMuted", text: "textPrimary" },
  { name: "Primary text", token: "textPrimary", text: "background" },
  { name: "Secondary text", token: "textSecondary", text: "background" },
  { name: "Primary", token: "primary", text: "primaryContrast" },
  {
    name: "Primary hover",
    token: "primaryLight",
    darkToken: "primaryDark",
    text: "primaryContrast",
  },
  { name: "Secondary", token: "secondary", text: "background" },
  { name: "Link", token: "secondary", text: "background" },
  { name: "Tertiary", token: "tertiary", text: "background" },
  { name: "Error", token: "error", text: "errorContrast" },
];

const cssVariableNames = {
  background: "color-background",
  surface: "color-surface",
  surfaceMuted: "color-surface-muted",
  textPrimary: "color-text-primary",
  textSecondary: "color-text-secondary",
  border: "color-border",
  primary: "color-primary",
  primaryLight: "color-primary-light",
  primaryDark: "color-primary-dark",
  primaryContrast: "color-primary-contrast",
  secondary: "color-secondary",
  secondaryLight: "color-secondary-light",
  secondaryDark: "color-secondary-dark",
  tertiary: "color-tertiary",
  tertiaryLight: "color-tertiary-light",
  tertiaryDark: "color-tertiary-dark",
  error: "color-error",
  errorContrast: "color-error-contrast",
};

export const applyPalette = (isDarkTheme) => {
  const palette = themePalettes[isDarkTheme ? "dark" : "light"];

  document.documentElement.style.colorScheme = isDarkTheme ? "dark" : "light";
  Object.entries(cssVariableNames).forEach(([token, variable]) => {
    document.documentElement.style.setProperty(`--${variable}`, palette[token]);
  });
  document.documentElement.style.setProperty(
    "--color-link",
    palette.secondary
  );
};

export const getAntdTheme = (isDarkTheme) => {
  const palette = themePalettes[isDarkTheme ? "dark" : "light"];

  return {
    algorithm: isDarkTheme
      ? antdTheme.darkAlgorithm
      : antdTheme.defaultAlgorithm,
    token: {
      fontFamily: '"Rubik", sans-serif',
      fontSize: 14,
      colorPrimary: palette.primary,
      colorPrimaryHover: isDarkTheme
        ? palette.primaryDark
        : palette.primaryLight,
      colorPrimaryActive: palette.primaryDark,
      colorTextLightSolid: palette.primaryContrast,
      colorLink: palette.secondary,
      colorLinkHover: palette.secondaryLight,
      colorLinkActive: palette.secondaryDark,
      colorError: palette.error,
      colorWarning: palette.error,
      colorBgBase: palette.background,
      colorBgContainer: palette.surface,
      colorBgElevated: palette.surface,
      colorText: palette.textPrimary,
      colorTextSecondary: palette.textSecondary,
      colorBorder: palette.border,
      colorBorderSecondary: palette.border,
      borderRadius: 12,
      borderRadiusLG: 16,
      controlHeight: 44,
    },
    components: {
      Button: {
        defaultBg: palette.surfaceMuted,
        defaultColor: palette.textPrimary,
        defaultBorderColor: palette.border,
        defaultHoverBg: palette.surface,
        defaultHoverColor: palette.textPrimary,
        defaultHoverBorderColor: palette.secondary,
        defaultShadow: "none",
        primaryColor: palette.primaryContrast,
        primaryShadow: "none",
        dangerColor: palette.errorContrast,
        borderRadius: 999,
      },
      Card: {
        colorBgContainer: palette.surface,
        borderRadiusLG: 16,
      },
      Layout: {
        bodyBg: palette.background,
        headerBg: palette.surface,
        footerBg: palette.surface,
      },
      Menu: {
        itemBg: "transparent",
        itemSelectedColor: palette.secondary,
        itemSelectedBg: palette.surfaceMuted,
        horizontalItemSelectedColor: palette.secondary,
      },
      Modal: {
        contentBg: palette.surface,
        headerBg: palette.surface,
        titleColor: palette.textPrimary,
      },
      Tooltip: {
        colorBgSpotlight: palette.textPrimary,
        colorTextLightSolid: palette.background,
      },
    },
  };
};
