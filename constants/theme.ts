/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

// Charte graphique basée sur le logo UTY
// Palette principale (bleu du logo)
const primary = '#4F5AED'; // Bleu principal UTY
const primaryLight = '#6B7BFF'; // Bleu clair
const primaryDark = '#3A47CC'; // Bleu foncé
const primaryForeground = '#ffffff';

// Couleurs d'accent (complémentaires)
const accentOrange = '#F97316'; // Orange livreur
const accentGreen = '#10B981'; // Vert vendeur
const accentBlue = '#0F9AFE'; // Bleu action

// Couleurs claires
const backgroundLight = '#FFFFFF';
const foregroundLight = '#111827';
const secondaryLight = '#F3F4F6';
const secondaryForegroundLight = '#374151';
const mutedLight = '#F3F4F6';
const mutedForegroundLight = '#000000'; // Noir pour contraste maximal
const accentLight = '#EEF2FF';
const borderLight = '#E5E7EB';
const inputBackgroundLight = '#F9FAFB';
const destructiveLight = '#EF4444';

// Couleurs sombres
const backgroundDark = '#0F1419';
const foregroundDark = '#F9FAFB';
const secondaryDark = '#1F2937';
const secondaryForegroundDark = '#E5E7EB';
const mutedDark = '#374151';
const mutedForegroundDark = '#9CA3AF';
const accentDark = '#312E81';
const borderDark = '#374151';
const destructiveDark = '#DC2626';

const tintColorLight = primary;
const tintColorDark = primaryLight;

export const Colors = {
  light: {
    text: foregroundLight,
    foreground: foregroundLight,
    background: backgroundLight,
    primary,
    primaryLight,
    primaryDark,
    primaryForeground,
    tint: tintColorLight,
    icon: '#000000',
    tabIconDefault: '#000000', // Noir pour contraste maximal
    tabIconSelected: primary,
    card: backgroundLight,
    border: borderLight,
    muted: mutedLight,
    mutedForeground: mutedForegroundLight,
    accent: accentLight,
    accentBlue,
    accentGreen,
    accentOrange,
    secondary: secondaryLight,
    secondaryForeground: secondaryForegroundLight,
    inputBackground: inputBackgroundLight,
    destructive: destructiveLight,
  },
  dark: {
    text: foregroundDark,
    foreground: foregroundDark,
    background: backgroundDark,
    primary: primaryLight,
    primaryLight,
    primaryDark: primary,
    primaryForeground: backgroundDark,
    tint: tintColorDark,
    icon: '#000000',
    tabIconDefault: '#9CA3AF',
    tabIconSelected: primaryLight,
    card: secondaryDark,
    border: borderDark,
    muted: mutedDark,
    mutedForeground: mutedForegroundDark,
    accent: accentDark,
    accentBlue,
    accentGreen,
    accentOrange,
    secondary: secondaryDark,
    secondaryForeground: secondaryForegroundDark,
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
  xxl: 32,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 9999,
};

export const Typography = {
  baseSize: 16,
  weightNormal: '400' as const,
  weightMedium: '500' as const,
};

// Couleurs par rôle (basées sur le logo UTY)
export const RoleColors = {
  client: accentBlue,
  vendor: accentGreen,
  courier: accentOrange,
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
