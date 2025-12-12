import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Radius } from '@/constants/theme';

type GlassCardProps = {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
};

export function GlassCard({ children, style, intensity = 0.95 }: GlassCardProps) {
  return (
    <View style={[styles.container, { backgroundColor: `rgba(255, 255, 255, ${intensity})` }, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 5,
  },
});

