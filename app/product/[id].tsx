import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { Shadows, ContainerPadding, MarginSystem } from '@/constants/shadows';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { AnimatedCard } from '@/components/ui/animated-card';
import { useAppSelector } from '@/state/store';
import { selectIsAuthenticated } from '@/state/slices/authSlice';
import { setGlobalPendingAction } from '@/hooks/use-auth-gate';

const { width } = Dimensions.get('window');

const PRIMARY_COLOR = RoleColors.client;
const PRIMARY_LIGHT = '#60A5FA';
const WARM_ACCENT = '#F59E0B';

const MOCK_PRODUCT = {
  id: '1',
  name: 'iPhone 15 Pro Max 256GB',
  subtitle: 'Titane Naturel - Édition Premium',
  price: 1850000,
  oldPrice: 2200000,
  rating: 4.9,
  reviews: 2567,
  sold: 12341,
  stock: 24,
  colors: [
    { id: 'natural', name: 'Titane naturel', hex: '#8F8A81' },
    { id: 'blue', name: 'Titane bleu', hex: '#394E5C' },
    { id: 'white', name: 'Titane blanc', hex: '#E8E8E3' },
    { id: 'black', name: 'Titane noir', hex: '#3A3A3C' },
  ],
  sizes: ['128GB', '256GB', '512GB', '1TB'],
  description: 'Le iPhone 15 Pro Max. Forgé en titane de qualité aérospatiale avec puce A17 Pro révolutionnaire.',
  features: [
    'Écran Super Retina XDR ProMotion 6,7" 120Hz',
    'Puce A17 Pro - GPU 6 cœurs',
    'Système caméra Pro: 48MP + 12MP + 12MP',
    'Design en titane aérospatial',
    'Autonomie jusqu\'à 29h de vidéo',
  ],
  seller: {
    name: 'Apple Store Kinshasa',
    rating: 4.9,
    sales: 15678,
    verified: true,
    responseTime: '< 1h',
  },
};

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');
  const [isFavorite, setIsFavorite] = useState(false);

  const product = MOCK_PRODUCT;
  const discount = Math.round((1 - product.price / product.oldPrice) * 100);

  const requireAuth = (action: () => void) => {
    if (isAuthenticated) {
      action();
    } else {
      setGlobalPendingAction(action);
      router.push('/auth/modal');
    }
  };

  const handleAddToCart = () => {
    requireAuth(() => Alert.alert('Succès', 'Produit ajouté au panier !'));
  };

  const handleBuyNow = () => {
    requireAuth(() => Alert.alert('Achat', 'Redirection vers le paiement...'));
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.hero}>
          <LinearGradient 
            colors={[PRIMARY_LIGHT + '40', PRIMARY_COLOR + '20']} 
            style={styles.heroGradient}
          >
            <IconSymbol name="photo" size={100} color={PRIMARY_COLOR} />
          </LinearGradient>

          {/* Actions */}
          <TouchableOpacity style={styles.fabBtn} onPress={() => router.back()}>
            <View style={styles.fabContent}>
              <IconSymbol name="chevron.left" size={20} color={Colors.light.foreground} />
            </View>
          </TouchableOpacity>

          <View style={styles.topRightActions}>
            <TouchableOpacity style={styles.fabBtn} onPress={() => setIsFavorite(!isFavorite)}>
              <View style={[styles.fabContent, isFavorite && { backgroundColor: Colors.light.destructive }]}>
                <IconSymbol name={isFavorite ? "heart.fill" : "heart"} size={18} color={isFavorite ? '#FFFFFF' : Colors.light.foreground} />
              </View>
            </TouchableOpacity>
          </View>

          {/* Discount */}
          <View style={[styles.discountBadge, { backgroundColor: WARM_ACCENT, ...Shadows.sm }]}>
            <IconSymbol name="bolt.fill" size={12} color="#FFFFFF" />
            <Text style={styles.discountText}>-{discount}%</Text>
          </View>
        </View>

        {/* Info */}
        <View style={styles.infoContainer}>
          {/* Title */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>{product.name}</Text>
            <Text style={styles.subtitle}>{product.subtitle}</Text>
            
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <IconSymbol name="star.fill" size={14} color={WARM_ACCENT} />
                <Text style={styles.statValue}>{product.rating}</Text>
                <Text style={styles.statLabel}>({product.reviews})</Text>
              </View>
              
              <View style={styles.statDivider} />
              
              <View style={styles.stat}>
                <IconSymbol name="checkmark.circle.fill" size={14} color="#10B981" />
                <Text style={styles.statValue}>{(product.sold / 1000).toFixed(1)}K</Text>
                <Text style={styles.statLabel}>vendus</Text>
              </View>
            </View>
          </View>

          {/* Price */}
          <LinearGradient
            colors={[PRIMARY_COLOR, PRIMARY_LIGHT]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.priceCard}
          >
            <View style={styles.priceContent}>
              <View>
                <Text style={styles.priceLabel}>Prix Spécial</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.price}>{product.price.toLocaleString()}</Text>
                  <Text style={styles.currency}>FC</Text>
                </View>
                <Text style={styles.oldPrice}>{product.oldPrice.toLocaleString()} FC</Text>
              </View>
              <View style={styles.savingsCard}>
                <Text style={styles.savingsText}>Économie</Text>
                <Text style={styles.savingsAmount}>
                  {((product.oldPrice - product.price) / 1000).toFixed(0)}K FC
                </Text>
              </View>
            </View>
          </LinearGradient>

          {/* Colors */}
          <View style={styles.optionSection}>
            <Text style={styles.optionTitle}>Couleur: <Text style={styles.optionValue}>{product.colors[selectedColor].name}</Text></Text>
            <View style={styles.colorGrid}>
              {product.colors.map((color, index) => (
                <TouchableOpacity
                  key={color.id}
                  style={[
                    styles.colorOption, 
                    selectedColor === index && { borderColor: PRIMARY_COLOR, ...Shadows.sm }
                  ]}
                  onPress={() => setSelectedColor(index)}
                >
                  <View style={[styles.colorCircle, { backgroundColor: color.hex }]} />
                  {selectedColor === index && (
                    <View style={[styles.colorCheck, { backgroundColor: PRIMARY_COLOR }]}>
                      <IconSymbol name="checkmark" size={14} color="#FFFFFF" />
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Sizes */}
          <View style={styles.optionSection}>
            <Text style={styles.optionTitle}>Stockage</Text>
            <View style={styles.sizeGrid}>
              {product.sizes.map((size, index) => (
                <TouchableOpacity 
                  key={size} 
                  style={styles.sizeWrapper} 
                  onPress={() => setSelectedSize(index)}
                >
                  {selectedSize === index ? (
                    <View style={[styles.sizeOption, { backgroundColor: PRIMARY_COLOR, ...Shadows.sm }]}>
                      <Text style={styles.sizeTextActive}>{size}</Text>
                    </View>
                  ) : (
                    <View style={styles.sizeOptionInactive}>
                      <Text style={styles.sizeText}>{size}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Quantity */}
          <View style={styles.optionSection}>
            <Text style={styles.optionTitle}>Quantité</Text>
            <View style={styles.quantityRow}>
              <TouchableOpacity
                style={styles.quantityBtn}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <IconSymbol name="minus" size={18} color={PRIMARY_COLOR} />
              </TouchableOpacity>
              
              <View style={styles.quantityDisplay}>
                <Text style={styles.quantityText}>{quantity}</Text>
              </View>
              
              <TouchableOpacity
                style={styles.quantityBtn}
                onPress={() => setQuantity(Math.min(product.stock, quantity + 1))}
              >
                <IconSymbol name="plus" size={18} color={PRIMARY_COLOR} />
              </TouchableOpacity>
              
              <View style={[styles.totalDisplay, { backgroundColor: PRIMARY_COLOR + '15' }]}>
                <Text style={[styles.totalLabel, { color: PRIMARY_COLOR }]}>Total</Text>
                <Text style={[styles.totalValue, { color: PRIMARY_COLOR }]}>
                  {(product.price * quantity / 1000).toFixed(0)}K FC
                </Text>
              </View>
            </View>
          </View>

          {/* Seller */}
          <AnimatedCard style={styles.sellerCard} elevation="sm">
            <View style={styles.sellerContent}>
              <View style={styles.sellerInfo}>
                <View style={[styles.sellerAvatar, { backgroundColor: RoleColors.vendor }]}>
                  <IconSymbol name="storefront.fill" size={24} color="#FFFFFF" />
                </View>
                
                <View style={styles.sellerDetails}>
                  <View style={styles.sellerNameRow}>
                    <Text style={styles.sellerName}>{product.seller.name}</Text>
                    <IconSymbol name="checkmark.seal.fill" size={16} color={PRIMARY_COLOR} />
                  </View>
                  <View style={styles.sellerStats}>
                    <IconSymbol name="star.fill" size={12} color={WARM_ACCENT} />
                    <Text style={styles.sellerRating}>{product.seller.rating}</Text>
                    <Text style={styles.sellerSales}>• {product.seller.sales} ventes</Text>
                  </View>
                </View>
              </View>
              
              <TouchableOpacity style={[styles.chatBtn, { backgroundColor: PRIMARY_COLOR, ...Shadows.sm }]}>
                <IconSymbol name="text.bubble.fill" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </AnimatedCard>

          {/* Tabs */}
          <View style={styles.tabs}>
            {(['description', 'reviews'] as const).map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[
                  styles.tab, 
                  activeTab === tab && [styles.tabActive, { backgroundColor: PRIMARY_COLOR }]
                ]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                  {tab === 'description' ? 'Description' : `Avis (${product.reviews})`}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Content */}
          <View style={styles.tabContent}>
            {activeTab === 'description' && (
              <View>
                <Text style={styles.description}>{product.description}</Text>
                <View style={styles.features}>
                  {product.features.map((feature, index) => (
                    <View key={index} style={styles.featureRow}>
                      <View style={[styles.featureIcon, { backgroundColor: PRIMARY_COLOR + '15' }]}>
                        <IconSymbol name="checkmark" size={14} color={PRIMARY_COLOR} />
                      </View>
                      <Text style={styles.featureText}>{feature}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom */}
      <View style={styles.bottomContainer}>
        <View style={styles.bottomActions}>
          <TouchableOpacity 
            style={[styles.cartIconBtn, { backgroundColor: PRIMARY_COLOR, ...Shadows.primary }]} 
            onPress={handleAddToCart}
          >
            <IconSymbol name="cart.fill" size={22} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.buyNowBtn, { backgroundColor: PRIMARY_COLOR, ...Shadows.primary }]} 
            onPress={handleBuyNow} 
            activeOpacity={0.9}
          >
            <Text style={styles.buyNowText}>Acheter maintenant</Text>
            <View style={styles.buyNowPrice}>
              <Text style={styles.buyNowPriceText}>
                {(product.price / 1000).toFixed(0)}K FC
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  hero: {
    width: width,
    height: width * 0.9,
    position: 'relative',
  },
  heroGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabBtn: {
    position: 'absolute',
    top: 50,
    left: ContainerPadding.screen,
  },
  fabContent: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  topRightActions: {
    position: 'absolute',
    top: 50,
    right: ContainerPadding.screen,
  },
  discountBadge: {
    position: 'absolute',
    top: 50,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
  },
  discountText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  infoContainer: {
    backgroundColor: '#F9FAFB',
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    marginTop: -Radius.xxl,
    paddingTop: Spacing.xl,
  },
  titleSection: {
    paddingHorizontal: ContainerPadding.screen,
    marginBottom: MarginSystem.group,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.light.foreground,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.light.muted,
    marginBottom: Spacing.md,
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.light.foreground,
  },
  statLabel: {
    fontSize: 13,
    color: Colors.light.muted,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: 20,
    backgroundColor: Colors.light.border,
    marginHorizontal: Spacing.md,
  },
  priceCard: {
    marginHorizontal: ContainerPadding.screen,
    marginBottom: MarginSystem.group,
    borderRadius: Radius.xl,
    ...Shadows.md,
  },
  priceContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: ContainerPadding.card,
  },
  priceLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 4,
    fontWeight: '600',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  price: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -1,
  },
  currency: {
    fontSize: 16,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.95)',
  },
  oldPrice: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.7)',
    textDecorationLine: 'line-through',
    marginTop: 2,
    fontWeight: '500',
  },
  savingsCard: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    alignItems: 'center',
  },
  savingsText: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.95)',
    marginBottom: 2,
    fontWeight: '600',
  },
  savingsAmount: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  optionSection: {
    paddingHorizontal: ContainerPadding.screen,
    marginBottom: MarginSystem.group,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.light.foreground,
    marginBottom: Spacing.md,
    letterSpacing: -0.3,
  },
  optionValue: {
    fontWeight: '600',
    color: Colors.light.mutedForeground,
  },
  colorGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  colorOption: {
    width: 52,
    height: 52,
    borderRadius: Radius.lg,
    backgroundColor: Colors.light.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorCircle: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
  },
  colorCheck: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sizeGrid: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  sizeWrapper: {
    flex: 1,
  },
  sizeOption: {
    paddingVertical: Spacing.md,
    alignItems: 'center',
    borderRadius: Radius.md,
  },
  sizeOptionInactive: {
    paddingVertical: Spacing.md,
    alignItems: 'center',
    backgroundColor: Colors.light.secondary,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  sizeText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  sizeTextActive: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  quantityBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.light.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  quantityDisplay: {
    minWidth: 48,
    alignItems: 'center',
  },
  quantityText: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.light.foreground,
  },
  totalDisplay: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: Radius.md,
    alignItems: 'flex-end',
  },
  totalLabel: {
    fontSize: 12,
    marginBottom: 2,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  sellerCard: {
    marginHorizontal: ContainerPadding.screen,
    marginBottom: MarginSystem.group,
    backgroundColor: Colors.light.card,
  },
  sellerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: ContainerPadding.card,
  },
  sellerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: Spacing.md,
  },
  sellerAvatar: {
    width: 52,
    height: 52,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sellerDetails: {
    flex: 1,
  },
  sellerNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  sellerName: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.light.foreground,
    letterSpacing: -0.3,
  },
  sellerStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sellerRating: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  sellerSales: {
    fontSize: 13,
    color: Colors.light.muted,
    fontWeight: '500',
  },
  chatBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: ContainerPadding.screen,
    marginBottom: MarginSystem.group,
    backgroundColor: Colors.light.secondary,
    borderRadius: Radius.xl,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.lg,
    alignItems: 'center',
  },
  tabActive: {},
  tabText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.muted,
  },
  tabTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  tabContent: {
    paddingHorizontal: ContainerPadding.screen,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: Colors.light.foreground,
    marginBottom: Spacing.lg,
    fontWeight: '500',
  },
  features: {
    gap: Spacing.md,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  featureIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  featureText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 22,
    color: Colors.light.foreground,
    fontWeight: '500',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    ...Shadows.xl,
  },
  bottomActions: {
    flexDirection: 'row',
    padding: ContainerPadding.screen,
    paddingBottom: Spacing.xl + 10,
    gap: Spacing.md,
  },
  cartIconBtn: {
    width: 56,
    height: 56,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buyNowBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    height: 56,
    borderRadius: Radius.lg,
  },
  buyNowText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  buyNowPrice: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  buyNowPriceText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#FFFFFF',
  },
});
