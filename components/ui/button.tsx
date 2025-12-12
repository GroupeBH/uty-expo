import React, { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, StyleProp, ViewStyle, TextStyle } from 'react-native';

import { Colors, Radius, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive';

type Size = 'md' | 'lg';

export type ButtonProps = {
  title?: string;
  children?: ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: Variant;
  size?: Size;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

export function Button({
  title,
  children,
  onPress,
  disabled,
  loading,
  variant = 'primary',
  size = 'md',
  style,
  textStyle,
}: ButtonProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];

  const { container, text } = getStyles({ variant, size, palette, disabled: disabled || loading });

  const content = children || title;

  return (
    <Pressable
      style={({ pressed }) => [
        container,
        pressed && !disabled ? { opacity: 0.8 } : null,
        style,
      ]}
      disabled={disabled || loading}
      onPress={onPress}>
      {loading ? (
        <ActivityIndicator color={text.color} />
      ) : typeof content === 'string' ? (
        <Text style={[text, textStyle]} numberOfLines={1}>
          {content}
        </Text>
      ) : (
        content
      )}
    </Pressable>
  );
}

function getStyles({
  variant,
  size,
  palette,
  disabled,
}: {
  variant: Variant;
  size: Size;
  palette: typeof Colors.light;
  disabled?: boolean;
}) {
  const verticalPadding = size === 'lg' ? 16 : 12;
  const horizontalPadding = size === 'lg' ? 24 : 16;
  const baseTextSize = size === 'lg' ? 16 : 14;

  const variants: Record<Variant, { background: string; color: string; border?: string }> = {
    primary: { background: palette.primary, color: palette.primaryForeground },
    secondary: { background: palette.secondary, color: palette.secondaryForeground ?? palette.text },
    ghost: { background: 'transparent', color: palette.text },
    outline: { background: 'transparent', color: palette.primary, border: palette.primary },
    destructive: { background: palette.destructive, color: '#fff' },
  };

  const selected = variants[variant];

  return {
    container: {
      backgroundColor: disabled ? palette.muted : selected.background,
      borderColor: selected.border ?? selected.background,
      borderWidth: variant === 'outline' ? 2 : 0,
      paddingVertical: verticalPadding,
      paddingHorizontal: horizontalPadding,
      borderRadius: Radius.xl,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      gap: 8,
      opacity: disabled ? 0.5 : 1,
      shadowColor: variant === 'primary' ? palette.primary : '#000',
      shadowOffset: { width: 0, height: variant === 'primary' ? 4 : 2 },
      shadowOpacity: variant === 'primary' ? 0.3 : 0.1,
      shadowRadius: variant === 'primary' ? 8 : 4,
      elevation: variant === 'primary' ? 6 : 2,
    },
    text: {
      color: disabled ? palette.mutedForeground : selected.color,
      fontWeight: '600' as const,
      fontSize: baseTextSize,
      letterSpacing: 0.5,
    },
  };
}

export default Button;

