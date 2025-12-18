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

// Palette cohérente basée sur RoleColors.client (#0F9AFE)
const PRIMARY_COLOR = RoleColors.client;
const PRIMARY_LIGHT = '#60A5FA';
const ACCENT_COLOR = '#8B5CF6'; // Violet élégant
const ACCENT_LIGHT = '#A78BFA';
const WARM_ACCENT = '#F59E0B'; // Orange doux pour les promotions
const WARM_LIGHT = '#FCD34D';

const CATEGORIES = [
  { id: 'electronics', name: 'Tech', icon: 'desktopcomputer', color: PRIMARY_COLOR },
  { id: 'fashion', name: 'Mode', icon: 'tshirt.fill', color: ACCENT_COLOR },
  { id: 'home', name: 'Maison', icon: 'house.fill', color: '#10B981' },
  { id: 'beauty', name: 'Beauté', icon: 'sparkles', color: '#EC4899' },
  { id: 'sports', name: 'Sports', icon: 'sportscourt.fill', color: '#6366F1' },
  { id: 'food', name: 'Food', icon: 'cart.fill', color: '#14B8A6' },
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
    shimmer.value = withRepeat(withTiming(1, { duration: 2500 }), -1, false);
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
        {/* Header Élégant */}
        <LinearGradient
          colors={[PRIMARY_COLOR, PRIMARY_LIGHT]}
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

          {/* Search Raffiné */}
          <TouchableOpacity
            style={styles.searchBar}
            onPress={() => router.push('/(client-tabs)/search')}
            activeOpacity={0.9}
          >
            <View style={styles.searchContent}>
              <IconSymbol name="magnifyingglass" size={20} color={PRIMARY_COLOR} />
              <Text style={styles.searchPlaceholder}>Rechercher un produit...</Text>
              <IconSymbol name="mic.circle.fill" size={24} color={PRIMARY_COLOR} />
            </View>
          </TouchableOpacity>
        </LinearGradient>

        {/* Banner Premium Cohérent */}
        <View style={styles.bannerContainer}>
          <GradientCard 
            colors={[WARM_ACCENT, WARM_LIGHT]} 
            style={styles.megaBanner}
          >
            <Animated.View style={[styles.shimmerOverlay, shimmerStyle]}>
              <LinearGradient
                colors={['transparent', 'rgba(255,255,255,0.25)', 'transparent']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={StyleSheet.absoluteFill}
              />
            </Animated.View>
            
            <View style={styles.bannerContent}>
              <View style={styles.bannerBadge}>
                <IconSymbol name="bolt.fill" size={12} color="#FFFFFF" />
                <Text style={styles.bannerBadgeText}>OFFRE SPÉCIALE</Text>
              </View>
              <Text style={styles.bannerTitle}>Jusqu'à 70%</Text>
              <Text style={styles.bannerSubtitle}>de réduction</Text>
              <TouchableOpacity style={styles.bannerButton}>
                <Text style={styles.bannerButtonText}>Découvrir</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.bannerIllustration}>
              <View style={[styles.floatingCircle, styles.circle1]} />
              <View style={[styles.floatingCircle, styles.circle2]} />
              <View style={[styles.floatingCircle, styles.circle3]} />
            </View>
          </GradientCard>
        </View>

        {/* Categories Élégantes */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Catégories</Text>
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
                <View style={[styles.categoryCard, { backgroundColor: cat.color + '15' }]}>
                  <View style={[styles.categoryIconBg, { backgroundColor: cat.color }]}>
                    <IconSymbol name={cat.icon as any} size={24} color="#FFFFFF" />
                  </View>
                </View>
                <Text style={styles.categoryName}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Flash Sale Cohérent */}
        <View style={styles.section}>
          <View style={styles.flashHeader}>
            <View style={styles.flashTitleRow}>
              <View style={[styles.flashIconBg, { backgroundColor: WARM_ACCENT }]}>
                <IconSymbol name="bolt.fill" size={18} color="#FFFFFF" />
              </View>
              <View style={styles.flashTitleCol}>
                <Text style={styles.sectionTitle}>Ventes Flash</Text>
                <Text style={styles.flashSubtitle}>Offres à durée limitée</Text>
              </View>
            </View>
            
            <View style={styles.countdown}>
              {[countdown.hours, countdown.minutes, countdown.seconds].map((val, idx) => (
                <React.Fragment key={idx}>
                  <View style={[styles.countdownBox, { backgroundColor: WARM_ACCENT }]}>
                    <Text style={styles.countdownText}>{formatTime(val)}</Text>
                  </View>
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
                  <View style={[styles.discountBadge, { backgroundColor: WARM_ACCENT }]}>
                    <Text style={styles.discountText}>-{discount}%</Text>
                  </View>
                  
                  <View style={styles.flashImageContainer}>
                    <LinearGradient
                      colors={['#F3F4F6', '#E5E7EB']}
                      style={styles.flashImage}
                    >
                      <IconSymbol name="photo" size={48} color={PRIMARY_COLOR} />
                    </LinearGradient>
                  </View>
                  
                  <View style={styles.flashInfo}>
                    <Text style={styles.flashName} numberOfLines={2}>{product.name}</Text>
                    <View style={styles.flashRatingRow}>
                      <IconSymbol name="star.fill" size={12} color={WARM_ACCENT} />
                      <Text style={styles.flashRatingText}>{product.rating}</Text>
                      <Text style={styles.flashSales}>· {product.sales} vendus</Text>
                    </View>
                    <View style={styles.flashPriceRow}>
                      <View>
                        <Text style={styles.flashPrice}>{(product.price / 1000).toFixed(0)}K FC</Text>
                        <Text style={styles.flashOldPrice}>{(product.oldPrice / 1000).toFixed(0)}K FC</Text>
                      </View>
                    </View>
                  </View>
                </AnimatedCard>
              );
            })}
          </ScrollView>
        </View>

        {/* Popular Products Raffinés */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Produits Populaires</Text>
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
                    colors={[PRIMARY_LIGHT + '40', PRIMARY_COLOR + '20']}
                    style={styles.productImage}
                  >
                    <IconSymbol name="photo" size={40} color={PRIMARY_COLOR} />
                  </LinearGradient>
                  
                  {!product.inStock && (
                    <View style={styles.outOfStockOverlay}>
                      <Text style={styles.outOfStockText}>Rupture de stock</Text>
                    </View>
                  )}
                  
                  <TouchableOpacity style={styles.wishlistBtn}>
                    <IconSymbol name="heart" size={18} color={Colors.light.muted} />
                  </TouchableOpacity>
                </View>
                
                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
                  <View style={styles.productRatingRow}>
                    <IconSymbol name="star.fill" size={12} color={WARM_ACCENT} />
                    <Text style={styles.productRatingText}>{product.rating}</Text>
                  </View>
                  <View style={styles.productBottom}>
                    <Text style={styles.productPrice}>{(product.price / 1000).toFixed(0)}K FC</Text>
                    <TouchableOpacity style={[styles.addBtn, { backgroundColor: PRIMARY_COLOR }]}>
                      <IconSymbol name="plus" size={18} color="#FFFFFF" />
                    </TouchableOpacity>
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
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingTop: Spacing.xxl + 24,
    paddingHorizontal: CARD_PADDING,
    paddingBottom: Spacing.xl + 4,
    borderBottomLeftRadius: Radius.xxl,
    borderBottomRightRadius: Radius.xxl,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  greeting: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.95)',
    fontWeight: '500',
    marginBottom: 4,
  },
  userName: {
    fontSize: 26,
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
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  notificationDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  searchBar: {
    borderRadius: Radius.xl,
    backgroundColor: '#FFFFFF',
    ...Shadows.sm,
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
    color: Colors.light.mutedForeground,
    fontWeight: '500',
  },
  bannerContainer: {
    paddingHorizontal: CARD_PADDING,
    marginTop: Spacing.lg,
    marginBottom: MarginSystem.section,
  },
  megaBanner: {
    height: 170,
    overflow: 'hidden',
    borderRadius: Radius.xl,
    ...Shadows.md,
  },
  shimmerOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  bannerContent: {
    padding: Spacing.lg,
    zIndex: 1,
  },
  bannerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
    marginBottom: Spacing.sm,
  },
  bannerBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  bannerTitle: {
    fontSize: 38,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -1.5,
    lineHeight: 42,
  },
  bannerSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: Spacing.md,
    opacity: 0.95,
  },
  bannerButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
    ...Shadows.sm,
  },
  bannerButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: WARM_ACCENT,
  },
  bannerIllustration: {
    position: 'absolute',
    right: -10,
    top: 10,
    width: 160,
    height: 160,
  },
  floatingCircle: {
    position: 'absolute',
    borderRadius: 9999,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  circle1: {
    width: 100,
    height: 100,
    top: 10,
    right: 0,
  },
  circle2: {
    width: 70,
    height: 70,
    top: 60,
    right: 50,
  },
  circle3: {
    width: 50,
    height: 50,
    top: 30,
    right: 80,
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
    fontSize: 20,
    fontWeight: '800',
    color: Colors.light.foreground,
    letterSpacing: -0.3,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  categoriesScroll: {
    paddingHorizontal: CARD_PADDING,
    gap: Spacing.md,
  },
  categoryWrapper: {
    alignItems: 'center',
    gap: Spacing.sm,
  },
  categoryCard: {
    width: 72,
    height: 72,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  categoryIconBg: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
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
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  flashIconBg: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  flashTitleCol: {
    flex: 1,
    marginLeft: Spacing.sm,
  },
  flashSubtitle: {
    fontSize: 12,
    color: Colors.light.mutedForeground,
    fontWeight: '500',
    marginTop: 2,
  },
  countdown: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countdownBox: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radius.md,
    ...Shadows.xs,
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
    marginHorizontal: 6,
  },
  flashScroll: {
    paddingHorizontal: CARD_PADDING,
    gap: MarginSystem.listItem,
  },
  flashCard: {
    width: 170,
    backgroundColor: Colors.light.card,
  },
  discountBadge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    zIndex: 1,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 6,
    borderRadius: Radius.md,
    ...Shadows.sm,
  },
  discountText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  flashImageContainer: {
    overflow: 'hidden',
  },
  flashImage: {
    width: '100%',
    height: 130,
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
    minHeight: 38,
  },
  flashRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Spacing.sm,
  },
  flashRatingText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  flashSales: {
    fontSize: 12,
    color: Colors.light.mutedForeground,
    fontWeight: '500',
  },
  flashPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  flashPrice: {
    fontSize: 18,
    fontWeight: '900',
    color: PRIMARY_COLOR,
    letterSpacing: -0.3,
  },
  flashOldPrice: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.light.muted,
    textDecorationLine: 'line-through',
    marginTop: 2,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: CARD_PADDING,
    gap: MarginSystem.listItem,
  },
  productCard: {
    width: PRODUCT_CARD_WIDTH,
    backgroundColor: Colors.light.card,
  },
  productImageContainer: {
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: 150,
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  outOfStockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
  },
  outOfStockText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  wishlistBtn: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    width: 36,
    height: 36,
    borderRadius: 18,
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
    minHeight: 38,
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
    fontSize: 17,
    fontWeight: '900',
    color: PRIMARY_COLOR,
    letterSpacing: -0.3,
  },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
});
