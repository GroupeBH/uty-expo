import React from 'react';
import { StyleSheet, TextInput, TextInputProps, View, ViewStyle } from 'react-native';

import { Colors, Radius, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export type InputProps = TextInputProps & {
  containerStyle?: ViewStyle;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
};

export function Input({ style, containerStyle, leftSlot, rightSlot, ...props }: InputProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];

  return (
    <View style={[styles.container, { borderColor: palette.border, backgroundColor: palette.inputBackground }, containerStyle]}>
      {leftSlot}
      <TextInput
        placeholderTextColor={palette.mutedForeground}
        style={[styles.input, { color: palette.text }, style]}
        {...props}
      />
      {rightSlot}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
    minHeight: 48,
  },
  input: {
    flex: 1,
    paddingVertical: 0,
    fontSize: 16,
    fontWeight: '400',
  },
});

export default Input;

