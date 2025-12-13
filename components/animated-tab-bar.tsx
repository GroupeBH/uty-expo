import React, { useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet, Text, Platform } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { IconSymbol } from './ui/icon-symbol';
import { Colors, Spacing, Radius } from '@/constants/theme';
import { Shadows } from '@/constants/shadows';

type TabBarProps = {
  state: any;
  descriptors: any;
  navigation: any;
  activeColor: string;
  inactiveColor?: string;
};

export function AnimatedTabBar({ 
  state, 
  descriptors, 
  navigation,
  activeColor,
  inactiveColor = Colors.light.muted,
}: TabBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.backdrop}>
        <LinearGradient
          colors={['rgba(255,255,255,0.98)', 'rgba(248,250,251,0.95)']}
          style={styles.gradient}
        >
          <View style={styles.tabBar}>
            {state.routes.map((route: any, index: number) => {
              const { options } = descriptors[route.key];
              const label = options.tabBarLabel ?? options.title ?? route.name;
              const isFocused = state.index === index;

              const onPress = () => {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });

                if (!isFocused && !event.defaultPrevented) {
                  navigation.navigate(route.name);
                }
              };

              const onLongPress = () => {
                navigation.emit({
                  type: 'tabLongPress',
                  target: route.key,
                });
              };

              return (
                <TabBarItem
                  key={route.key}
                  isFocused={isFocused}
                  label={label}
                  options={options}
                  activeColor={activeColor}
                  inactiveColor={inactiveColor}
                  onPress={onPress}
                  onLongPress={onLongPress}
                />
              );
            })}
          </View>
        </LinearGradient>
      </View>
    </View>
  );
}

type TabBarItemProps = {
  isFocused: boolean;
  label: string;
  options: any;
  activeColor: string;
  inactiveColor: string;
  onPress: () => void;
  onLongPress: () => void;
};

function TabBarItem({
  isFocused,
  label,
  options,
  activeColor,
  inactiveColor,
  onPress,
  onLongPress,
}: TabBarItemProps) {
  const backgroundOpacity = useSharedValue(0);
  const translateY = useSharedValue(0);

  useEffect(() => {
    // Animation du background
    backgroundOpacity.value = withTiming(isFocused ? 1 : 0, {
      duration: 250,
    });
    
    // Légère translation vers le haut - réduite pour éviter le flou
    translateY.value = withSpring(isFocused ? -1 : 0, {
      damping: 20,
      stiffness: 300,
    });
  }, [isFocused]);

  const backgroundStyle = useAnimatedStyle(() => ({
    opacity: backgroundOpacity.value,
    transform: [
      {
        scale: interpolate(
          backgroundOpacity.value,
          [0, 1],
          [0.85, 1],
          Extrapolate.CLAMP
        ),
      },
    ],
  }));

  const contentStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
    ],
  }));

  const labelStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      backgroundOpacity.value,
      [0, 1],
      [0.7, 1],
      Extrapolate.CLAMP
    ),
  }));

  const indicatorStyle = useAnimatedStyle(() => ({
    opacity: backgroundOpacity.value,
    transform: [
      {
        scaleX: interpolate(
          backgroundOpacity.value,
          [0, 1],
          [0.3, 1],
          Extrapolate.CLAMP
        ),
      },
    ],
  }));

  // Render icon - tailles FIXES multiples de 4 pour netteté maximale
  const iconSize = 28; // Taille fixe, pas de changement pour éviter le flou
  const renderIcon = () => {
    if (options.tabBarIcon) {
      const IconComponent = options.tabBarIcon({ 
        focused: isFocused, 
        color: isFocused ? activeColor : inactiveColor, 
        size: iconSize, // Taille constante
      });
      return IconComponent;
    }
    return null;
  };

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={label}
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.tab}
      activeOpacity={0.7}
    >
      {/* Active Background avec gradient */}
      <Animated.View style={[styles.activeBackground, backgroundStyle]}>
        <LinearGradient
          colors={[activeColor + '20', activeColor + '08']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.activeBg}
        />
      </Animated.View>

      {/* Content avec animation subtile */}
      <Animated.View style={[styles.content, contentStyle]}>
        {/* Icon Container - SANS scale pour éviter le flou */}
        <View style={styles.iconContainer}>
          <View style={styles.iconWrapper}>
            {renderIcon()}
          </View>
        </View>

        {/* Label */}
        <Animated.Text
          style={[
            styles.label,
            labelStyle,
            { 
              color: isFocused ? activeColor : inactiveColor,
              fontWeight: isFocused ? '700' : '600',
            },
          ]}
          numberOfLines={1}
        >
          {label}
        </Animated.Text>
      </Animated.View>

      {/* Active Indicator (barre supérieure) */}
      <Animated.View style={[styles.indicator, indicatorStyle]}>
        <LinearGradient
          colors={[activeColor, activeColor + 'DD']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.indicatorBar}
        />
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  backdrop: {
    ...Shadows.xl,
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    overflow: 'hidden',
  },
  gradient: {
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
  },
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.xs,
    paddingTop: Spacing.md,
    paddingBottom: Platform.OS === 'ios' ? Spacing.xl : Spacing.md,
    gap: Spacing.xs,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs,
    position: 'relative',
    minHeight: 68,
  },
  activeBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeBg: {
    width: '100%',
    height: '100%',
    borderRadius: Radius.lg,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginBottom: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 11,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  indicator: {
    position: 'absolute',
    top: 0,
    width: 44,
    height: 4,
    alignItems: 'center',
  },
  indicatorBar: {
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: Radius.sm,
    borderBottomRightRadius: Radius.sm,
  },
});
