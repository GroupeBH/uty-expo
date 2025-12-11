/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

// Tokens inspirés du prototype Figma (voir figma/src/styles/globals.css)
// Palette principale
const primary = '#030213';
const primaryForeground = '#ffffff';

// Couleurs claires
const backgroundLight = '#ffffff';
const foregroundLight = '#0f0f14';
const secondaryLight = '#ececf0';
const secondaryForegroundLight = primary;
const mutedLight = '#ececf0';
const mutedForegroundLight = '#717182';
const accentLight = '#e9ebef';
const borderLight = 'rgba(0,0,0,0.1)';
const inputBackgroundLight = '#f3f3f5';
const destructiveLight = '#d4183d';

// Couleurs sombres (approximations hex des oklch du Figma)
const backgroundDark = '#0f0f14';
const foregroundDark = '#f4f4f8';
const secondaryDark = '#3f3f4a';
const secondaryForegroundDark = '#f4f4f8';
const mutedDark = '#3f3f4a';
const mutedForegroundDark = '#b7bcc7';
const accentDark = '#3f3f4a';
const borderDark = '#3f3f4a';
const destructiveDark = '#9c2233';

const tintColorLight = primary;
const tintColorDark = primaryForeground;

export const Colors = {
  light: {
    text: foregroundLight,
    background: backgroundLight,
    tint: tintColorLight,
    icon: mutedForegroundLight,
    tabIconDefault: '#a0a3ad',
    tabIconSelected: tintColorLight,
    card: backgroundLight,
    border: borderLight,
    muted: mutedLight,
    mutedForeground: mutedForegroundLight,
    accent: accentLight,
    secondary: secondaryLight,
    secondaryForeground: secondaryForegroundLight,
    primaryForeground,
    inputBackground: inputBackgroundLight,
    destructive: destructiveLight,
  },
  dark: {
    text: foregroundDark,
    background: backgroundDark,
    tint: tintColorDark,
    icon: mutedForegroundDark,
    tabIconDefault: '#94A3B8',
    tabIconSelected: tintColorDark,
    card: backgroundDark,
    border: borderDark,
    muted: mutedDark,
    mutedForeground: mutedForegroundDark,
    accent: accentDark,
    secondary: secondaryDark,
    secondaryForeground: secondaryForegroundDark,
    primaryForeground: primary,
    inputBackground: backgroundDark,
    destructive: destructiveDark,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const Radius = {
  sm: 8,
  md: 10,
  lg: 12,
  xl: 14,
};

export const Typography = {
  baseSize: 16,
  weightNormal: '400' as const,
  weightMedium: '500' as const,
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
