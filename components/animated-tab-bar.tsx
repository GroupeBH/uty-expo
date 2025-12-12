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
  const scale = useSharedValue(1);
  const backgroundOpacity = useSharedValue(0);
  const iconScale = useSharedValue(1);
  const translateY = useSharedValue(0);

  useEffect(() => {
    // Animation du background
    backgroundOpacity.value = withTiming(isFocused ? 1 : 0, {
      duration: 250,
    });
    
    // Animation de l'icône
    iconScale.value = withSpring(isFocused ? 1.1 : 1, {
      damping: 12,
      stiffness: 300,
    });
    
    // Légère translation vers le haut
    translateY.value = withSpring(isFocused ? -2 : 0, {
      damping: 15,
      stiffness: 400,
    });
  }, [isFocused]);

  const backgroundStyle = useAnimatedStyle(() => ({
    opacity: backgroundOpacity.value,
    transform: [
      {
        scale: interpolate(
          backgroundOpacity.value,
          [0, 1],
          [0.8, 1],
          Extrapolate.CLAMP
        ),
      },
    ],
  }));

  const iconContainerStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: iconScale.value },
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
    transform: [
      { translateY: translateY.value },
    ],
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

  // Render icon - tailles fixes pour éviter le flou
  const renderIcon = () => {
    if (options.tabBarIcon) {
      const iconSize = isFocused ? 28 : 24; // Tailles paires pour netteté
      const IconComponent = options.tabBarIcon({ 
        focused: isFocused, 
        color: isFocused ? activeColor : inactiveColor, 
        size: iconSize,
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
          colors={[activeColor + '20', activeColor + '10']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.activeBg}
        />
      </Animated.View>

      {/* Icon Container */}
      <Animated.View style={[styles.iconContainer, iconContainerStyle]}>
        <View style={styles.iconWrapper}>
          {renderIcon()}
        </View>
      </Animated.View>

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

      {/* Active Indicator (barre supérieure) */}
      <Animated.View style={[styles.indicator, indicatorStyle]}>
        <LinearGradient
          colors={[activeColor, activeColor + 'CC']}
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
    paddingBottom: Platform.OS === 'ios' ? Spacing.lg : Spacing.md,
    gap: Spacing.xs,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs,
    position: 'relative',
    minHeight: 64,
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
  iconContainer: {
    marginBottom: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 11,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  indicator: {
    position: 'absolute',
    top: 0,
    width: 40,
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
