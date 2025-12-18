import { Shadows } from '@/constants/shadows';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { Platform, Text as RNText, StyleSheet, TouchableOpacity, View } from 'react-native';
import Animated, {
  Extrapolate,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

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
          colors={['rgba(255,255,255,0.98)', 'rgba(255,255,255,0.95)']}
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
  const backgroundOpacity = useSharedValue(isFocused ? 1 : 0);
  const indicatorScale = useSharedValue(isFocused ? 1 : 0);
  const labelOpacity = useSharedValue(isFocused ? 1 : 0.6);

  useEffect(() => {
    backgroundOpacity.value = withTiming(isFocused ? 1 : 0, {
      duration: 200,
    });
    
    indicatorScale.value = withSpring(isFocused ? 1 : 0, {
      damping: 15,
      stiffness: 200,
    });

    labelOpacity.value = withTiming(isFocused ? 1 : 0.6, {
      duration: 200,
    });
  }, [isFocused]);

  const backgroundStyle = useAnimatedStyle(() => ({
    opacity: backgroundOpacity.value,
    transform: [
      {
        scale: interpolate(
          backgroundOpacity.value,
          [0, 1],
          [0.9, 1],
          Extrapolate.CLAMP
        ),
      },
    ],
  }));

  const labelStyle = useAnimatedStyle(() => ({
    opacity: labelOpacity.value,
  }));

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scaleX: interpolate(
          indicatorScale.value,
          [0, 1],
          [0.4, 1],
          Extrapolate.CLAMP
        ),
      },
      {
        scaleY: indicatorScale.value,
      },
    ],
  }));

  // Render icon - SANS ANIMATION pour éviter le flou
  const iconSize = 28; // Taille fixe multiple de 4
  const renderIcon = () => {
    if (options.tabBarIcon) {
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
      activeOpacity={0.65}
    >
      {/* Active Indicator (barre supérieure avec gradient doux) */}
      <Animated.View style={[styles.indicator, indicatorStyle]}>
        <View
          style={[
            styles.indicatorBar,
            { 
              backgroundColor: activeColor,
              shadowColor: activeColor,
              shadowOpacity: 0.4,
              shadowRadius: 4,
              shadowOffset: { width: 0, height: 2 },
              elevation: 3,
            }
          ]}
        />
      </Animated.View>

      {/* Active Background subtil */}
      <Animated.View style={[styles.activeBackground, backgroundStyle]}>
        <View
          style={[
            styles.activeBg,
            { backgroundColor: activeColor + '12' } // Très subtil
          ]}
        />
      </Animated.View>

      {/* Content - SANS transformation pour garder les icônes nettes */}
      <View style={styles.content}>
        {/* Icon Container - Taille fixe, pas d'animation */}
        <View 
          style={styles.iconContainer}
          // Props pour forcer le rendu net
          shouldRasterizeIOS={false}
          renderToHardwareTextureAndroid={false}
        >
          {renderIcon()}
        </View>

        {/* Label */}
        <RNText
          style={[
            styles.label,
            { 
              color: isFocused ? activeColor : inactiveColor,
              fontWeight: isFocused ? '700' : '600',
              opacity: isFocused ? 1 : 0.8,
            },
          ]}
          numberOfLines={1}
          allowFontScaling={false}
        >
          {label}
        </RNText>
      </View>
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
    ...Shadows.lg,
    borderTopLeftRadius: Radius.xl + 4,
    borderTopRightRadius: Radius.xl + 4,
    overflow: 'visible',
    backgroundColor: '#FFFFFF',
  },
  gradient: {
    borderTopLeftRadius: Radius.xl + 4,
    borderTopRightRadius: Radius.xl + 4,
  },
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.xs,
    paddingTop: Spacing.sm,
    paddingBottom: Platform.OS === 'ios' ? Spacing.xl : Spacing.md,
    gap: Spacing.xs / 2,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.xs,
    position: 'relative',
    minHeight: 66,
  },
  indicator: {
    position: 'absolute',
    top: 0,
    width: 48,
    height: 3,
    alignItems: 'center',
    overflow: 'visible',
  },
  indicatorBar: {
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: Radius.sm,
    borderBottomRightRadius: Radius.sm,
  },
  activeBackground: {
    position: 'absolute',
    width: '90%',
    height: '85%',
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
    width: 32, // Légèrement plus grand que l'icône pour éviter le flou
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  label: {
    fontSize: 11,
    textAlign: 'center',
    letterSpacing: 0,
    includeFontPadding: false,
  },
});
