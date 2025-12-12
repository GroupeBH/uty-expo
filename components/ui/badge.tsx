import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { Colors, Radius, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Variant = 'default' | 'success' | 'warning' | 'destructive';

export type BadgeProps = {
  label: string;
  variant?: Variant;
  style?: ViewStyle;
};

export function Badge({ label, variant = 'default', style }: BadgeProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];

  const variants: Record<Variant, { bg: string; fg: string }> = {
    default: { bg: palette.secondary, fg: palette.secondaryForeground ?? palette.text },
    success: { bg: '#d1f7c4', fg: '#1b5e20' },
    warning: { bg: '#fff3cd', fg: '#8a6d3b' },
    destructive: { bg: palette.destructive ?? '#d4183d', fg: '#fff' },
  };

  const chosen = variants[variant];

  return (
    <View style={[styles.base, { backgroundColor: chosen.bg }, style]}>
      <Text style={[styles.text, { color: chosen.fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 13,
    fontWeight: '600',
  },
});

export default Badge;

