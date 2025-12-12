import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  withRepeat,
  withTiming,
  useSharedValue,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { Shadows, ContainerPadding, MarginSystem } from '@/constants/shadows';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { AnimatedCard } from '@/components/ui/animated-card';
import { GradientCard } from '@/components/ui/gradient-card';
import { useAppSelector } from '@/state/store';
import { selectUser, selectIsAuthenticated } from '@/state/slices/authSlice';

const { width } = Dimensions.get('window');
const CARD_PADDING = ContainerPadding.screen;
const PRODUCT_CARD_WIDTH = (width - CARD_PADDING * 3) / 2;

const CATEGORIES = [
  { id: 'electronics', name: 'Tech', icon: 'desktopcomputer', gradient: ['#667eea', '#764ba2'] },
  { id: 'fashion', name: 'Mode', icon: 'tshirt.fill', gradient: ['#f093fb', '#f5576c'] },
  { id: 'home', name: 'Maison', icon: 'house.fill', gradient: ['#4facfe', '#00f2fe'] },
  { id: 'beauty', name: 'Beaute', icon: 'sparkles', gradient: ['#fa709a', '#fee140'] },
  { id: 'sports', name: 'Sports', icon: 'sportscourt.fill', gradient: ['#30cfd0', '#330867'] },
  { id: 'food', name: 'Food', icon: 'cart.fill', gradient: ['#a8edea', '#fed6e3'] },
];

const FLASH_PRODUCTS = [
  { id: '1', name: 'iPhone 15 Pro', price: 1850000, oldPrice: 2200000, rating: 4.9, sales: 2341 },
  { id: '2', name: 'MacBook Air M3', price: 2100000, oldPrice: 2500000, rating: 4.8, sales: 1892 },
  { id: '3', name: 'AirPods Pro 2', price: 385000, oldPrice: 450000, rating: 4.7, sales: 5623 },
];

const POPULAR_PRODUCTS = [
  { id: '4', name: 'Samsung Galaxy S24', price: 1450000, rating: 4.8, inStock: true },
  { id: '5', name: 'Sony WH-1000XM5', price: 520000, rating: 4.9, inStock: true },
  { id: '6', name: 'iPad Pro 12.9"', price: 1680000, rating: 4.7, inStock: false },
  { id: '7', name: 'Apple Watch Ultra', price: 1280000, rating: 4.9, inStock: true },
];

export default function HomeScreen() {
  const router = useRouter();
  const user = useAppSelector(selectUser);

  const [countdown, setCountdown] = useState({ hours: 2, minutes: 45, seconds: 30 });
  
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(withTiming(1, { duration: 2000 }), -1, false);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else if (minutes > 0) { minutes--; seconds = 59; }
        else if (hours > 0) { hours--; minutes = 59; seconds = 59; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const userName = user?.username || user?.phone?.slice(-4) || 'Visiteur';
  const formatTime = (num: number) => num.toString().padStart(2, '0');

  const shimmerStyle = useAnimatedStyle(() => {
    const translateX = interpolate(shimmer.value, [0, 1], [-width, width], Extrapolate.CLAMP);
    return { transform: [{ translateX }] };
  });

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Premium */}
        <LinearGradient
          colors={['#667eea', '#764ba2', '#f093fb']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>Bonjour 👋</Text>
              <Text style={styles.userName}>{userName}</Text>
            </View>
            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.iconBtn}>
                <IconSymbol name="bell.fill" size={20} color="#FFFFFF" />
                <View style={styles.notificationDot} />
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.iconBtn}
                onPress={() => router.push('/(client-tabs)/cart')}
              >
                <IconSymbol name="cart.fill" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Search Premium */}
          <TouchableOpacity
            style={styles.searchBar}
            onPress={() => router.push('/(client-tabs)/search')}
            activeOpacity={0.9}
          >
            <View style={styles.searchContent}>
              <IconSymbol name="magnifyingglass" size={20} color="#667eea" />
              <Text style={styles.searchPlaceholder}>Rechercher un produit...</Text>
              <IconSymbol name="mic.circle.fill" size={24} color="#667eea" />
            </View>
          </TouchableOpacity>
        </LinearGradient>

        {/* Banner */}
        <View style={styles.bannerContainer}>
          <GradientCard colors={['#FF6B6B', '#FF8E53', '#FFA200']} style={styles.megaBanner}>
            <Animated.View style={[styles.shimmerOverlay, shimmerStyle]}>
              <LinearGradient
                colors={['transparent', 'rgba(255,255,255,0.3)', 'transparent']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={StyleSheet.absoluteFill}
              />
            </Animated.View>
            
            <View style={styles.bannerContent}>
              <View style={styles.bannerBadge}>
                <IconSymbol name="bolt.fill" size={12} color="#FFFFFF" />
                <Text style={styles.bannerBadgeText}>MEGA DEAL</Text>
              </View>
              <Text style={styles.bannerTitle}>70%</Text>
              <Text style={styles.bannerSubtitle}>de reduction</Text>
              <TouchableOpacity style={styles.bannerButton}>
                <Text style={styles.bannerButtonText}>Voir les offres</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.bannerIllustration}>
              <View style={[styles.floatingCircle, styles.circle1]} />
              <View style={[styles.floatingCircle, styles.circle2]} />
            </View>
          </GradientCard>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity onPress={() => router.push('/(client-tabs)/search')}>
              <Text style={styles.seeAllText}>Voir tout</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {CATEGORIES.map((cat) => (
              <TouchableOpacity key={cat.id} style={styles.categoryWrapper}>
                <GradientCard colors={cat.gradient} style={styles.categoryGradient}>
                  <IconSymbol name={cat.icon as any} size={28} color="#FFFFFF" />
                </GradientCard>
                <Text style={styles.categoryName}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Flash Sale */}
        <View style={styles.section}>
          <View style={styles.flashHeader}>
            <View style={styles.flashTitleRow}>
              <GradientCard colors={['#FF6B6B', '#FF8E53']} style={styles.flashIcon}>
                <IconSymbol name="bolt.fill" size={18} color="#FFFFFF" />
              </GradientCard>
              <Text style={styles.sectionTitle}>Flash Sale</Text>
            </View>
            
            <View style={styles.countdown}>
              {[countdown.hours, countdown.minutes, countdown.seconds].map((val, idx) => (
                <React.Fragment key={idx}>
                  <GradientCard colors={['#FF6B6B', '#FF8E53']} style={styles.countdownBox}>
                    <Text style={styles.countdownText}>{formatTime(val)}</Text>
                  </GradientCard>
                  {idx < 2 && <Text style={styles.countdownSep}>:</Text>}
                </React.Fragment>
              ))}
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.flashScroll}
          >
            {FLASH_PRODUCTS.map((product) => {
              const discount = Math.round((1 - product.price / product.oldPrice) * 100);
              return (
                <AnimatedCard
                  key={product.id}
                  onPress={() => router.push(`/product/${product.id}`)}
                  style={styles.flashCard}
                  elevation="md"
                >
                  <GradientCard colors={['#FF6B6B', '#FF8E53']} style={styles.discountBadge}>
                    <Text style={styles.discountText}>-{discount}%</Text>
                  </GradientCard>
                  
                  <LinearGradient
                    colors={['#f5f7fa', '#c3cfe2']}
                    style={styles.flashImage}
                  >
                    <IconSymbol name="photo" size={48} color="#667eea" />
                  </LinearGradient>
                  
                  <View style={styles.flashInfo}>
                    <Text style={styles.flashName} numberOfLines={2}>{product.name}</Text>
                    <View style={styles.flashRatingRow}>
                      <IconSymbol name="star.fill" size={12} color="#FFD700" />
                      <Text style={styles.flashRatingText}>{product.rating}</Text>
                    </View>
                    <View style={styles.flashPriceRow}>
                      <Text style={styles.flashPrice}>{(product.price / 1000).toFixed(0)}K</Text>
                      <Text style={styles.flashOldPrice}>{(product.oldPrice / 1000).toFixed(0)}K</Text>
                    </View>
                  </View>
                </AnimatedCard>
              );
            })}
          </ScrollView>
        </View>

        {/* Popular Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Populaires</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Voir tout</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.productsGrid}>
            {POPULAR_PRODUCTS.map((product) => (
              <AnimatedCard
                key={product.id}
                onPress={() => router.push(`/product/${product.id}`)}
                style={styles.productCard}
                elevation="sm"
              >
                <View style={styles.productImageContainer}>
                  <LinearGradient
                    colors={['#667eea', '#764ba2']}
                    style={styles.productImage}
                  >
                    <IconSymbol name="photo" size={40} color="#FFFFFF" />
                  </LinearGradient>
                  
                  {!product.inStock && (
                    <View style={styles.outOfStockOverlay}>
                      <Text style={styles.outOfStockText}>Rupture</Text>
                    </View>
                  )}
                  
                  <TouchableOpacity style={styles.wishlistBtn}>
                    <IconSymbol name="heart.fill" size={16} color="#FF6B6B" />
                  </TouchableOpacity>
                </View>
                
                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
                  <View style={styles.productRatingRow}>
                    <IconSymbol name="star.fill" size={12} color="#FFD700" />
                    <Text style={styles.productRatingText}>{product.rating}</Text>
                  </View>
                  <View style={styles.productBottom}>
                    <Text style={styles.productPrice}>{(product.price / 1000).toFixed(0)}K</Text>
                    <GradientCard colors={['#667eea', '#764ba2']} style={styles.addBtn}>
                      <IconSymbol name="plus" size={16} color="#FFFFFF" />
                    </GradientCard>
                  </View>
                </View>
              </AnimatedCard>
            ))}
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFB',
  },
  header: {
    paddingTop: Spacing.xxl + 20,
    paddingHorizontal: CARD_PADDING,
    paddingBottom: Spacing.xl,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  greeting: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '500',
    marginBottom: 4,
  },
  userName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  headerActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6B6B',
  },
  searchBar: {
    borderRadius: Radius.xxl,
    backgroundColor: 'rgba(255,255,255,0.95)',
    ...Shadows.md,
  },
  searchContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: CARD_PADDING,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 15,
    color: '#667eea',
    fontWeight: '500',
  },
  bannerContainer: {
    paddingHorizontal: CARD_PADDING,
    marginTop: -Spacing.md,
    marginBottom: MarginSystem.section,
  },
  megaBanner: {
    height: 160,
    overflow: 'hidden',
  },
  shimmerOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  bannerContent: {
    padding: Spacing.lg,
    zIndex: 1,
  },
  bannerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
    marginBottom: Spacing.xs,
  },
  bannerBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  bannerTitle: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -2,
    lineHeight: 52,
  },
  bannerSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: Spacing.md,
  },
  bannerButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
  bannerButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FF6B6B',
  },
  bannerIllustration: {
    position: 'absolute',
    right: -20,
    top: 20,
    width: 150,
    height: 150,
  },
  floatingCircle: {
    position: 'absolute',
    borderRadius: 9999,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  circle1: {
    width: 100,
    height: 100,
    top: 0,
    right: 0,
  },
  circle2: {
    width: 70,
    height: 70,
    top: 50,
    right: 40,
  },
  section: {
    marginBottom: MarginSystem.section,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: CARD_PADDING,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.light.foreground,
    letterSpacing: -0.3,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#667eea',
  },
  categoriesScroll: {
    paddingHorizontal: CARD_PADDING,
    gap: Spacing.md,
  },
  categoryWrapper: {
    alignItems: 'center',
    gap: Spacing.sm,
  },
  categoryGradient: {
    width: 72,
    height: 72,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  categoryName: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  flashHeader: {
    paddingHorizontal: CARD_PADDING,
    marginBottom: Spacing.md,
  },
  flashTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  flashIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countdown: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countdownBox: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radius.sm,
  },
  countdownText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  countdownSep: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.light.foreground,
    marginHorizontal: 4,
  },
  flashScroll: {
    paddingHorizontal: CARD_PADDING,
    gap: MarginSystem.listItem,
  },
  flashCard: {
    width: 160,
  },
  discountBadge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    zIndex: 1,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.sm,
  },
  discountText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  flashImage: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  flashInfo: {
    padding: Spacing.md,
  },
  flashName: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.foreground,
    marginBottom: 6,
    minHeight: 36,
  },
  flashRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 6,
  },
  flashRatingText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  flashPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing.sm,
  },
  flashPrice: {
    fontSize: 20,
    fontWeight: '900',
    color: '#667eea',
  },
  flashOldPrice: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.light.muted,
    textDecorationLine: 'line-through',
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: CARD_PADDING,
    gap: MarginSystem.listItem,
  },
  productCard: {
    width: PRODUCT_CARD_WIDTH,
  },
  productImageContainer: {
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: 140,
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  outOfStockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
  },
  outOfStockText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  wishlistBtn: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  productInfo: {
    padding: Spacing.md,
  },
  productName: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.foreground,
    marginBottom: 6,
    minHeight: 36,
  },
  productRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Spacing.sm,
  },
  productRatingText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  productBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  productPrice: {
    fontSize: 18,
    fontWeight: '900',
    color: '#667eea',
  },
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
