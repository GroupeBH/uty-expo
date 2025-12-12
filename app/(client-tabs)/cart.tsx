import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeOutDown, Layout } from 'react-native-reanimated';
import { Colors, Spacing, Radius } from '@/constants/theme';
import { Shadows, ContainerPadding, MarginSystem } from '@/constants/shadows';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { AnimatedCard } from '@/components/ui/animated-card';
import { GradientCard } from '@/components/ui/gradient-card';
import { useAppSelector } from '@/state/store';
import { selectIsAuthenticated } from '@/state/slices/authSlice';
import { setGlobalPendingAction } from '@/hooks/use-auth-gate';

const MOCK_CART = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    variant: '256GB - Titane naturel',
    price: 1850000,
    quantity: 1,
    seller: 'Apple Store',
    inStock: true,
  },
  {
    id: '2',
    name: 'AirPods Pro 2',
    variant: 'Blanc - USB-C',
    price: 385000,
    quantity: 2,
    seller: 'Apple Store',
    inStock: true,
  },
];

export default function CartScreen() {
  const router = useRouter();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  const [cartItems, setCartItems] = useState(MOCK_CART);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>(MOCK_CART.map((i) => i.id));

  const requireAuth = (action: () => void) => {
    if (isAuthenticated) {
      action();
    } else {
      setGlobalPendingAction(action);
      router.push('/auth/modal');
    }
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
    setSelectedItems((items) => items.filter((i) => i !== id));
  };

  const applyPromo = () => {
    if (promoCode.toLowerCase() === 'uty2024') {
      setPromoApplied(true);
      Alert.alert('Code applique', 'Reduction de 15% activee');
    } else {
      Alert.alert('Erreur', 'Code invalide');
    }
  };

  const selectedCartItems = cartItems.filter((item) => selectedItems.includes(item.id) && item.inStock);
  const subtotal = selectedCartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.15) : 0;
  const delivery = selectedCartItems.length > 0 ? 15000 : 0;
  const total = subtotal - discount + delivery;

  const handleCheckout = () => {
    requireAuth(() => {
      if (selectedCartItems.length === 0) {
        Alert.alert('Erreur', 'Selectionnez un article');
        return;
      }
      Alert.alert('Commande', 'Redirection...');
    });
  };

  if (cartItems.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <LinearGradient colors={['#667eea', '#764ba2']} style={styles.emptyIconContainer}>
          <IconSymbol name="cart.fill" size={64} color="#FFFFFF" />
        </LinearGradient>
        <Text style={styles.emptyTitle}>Panier vide</Text>
        <Text style={styles.emptyText}>Decouvrez nos produits</Text>
        
        <TouchableOpacity style={styles.shopBtnContainer} onPress={() => router.push('/(client-tabs)/search')}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.shopBtn}
          >
            <Text style={styles.shopBtnText}>Explorer</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.title}>Mon Panier</Text>
            <Text style={styles.itemCount}>{cartItems.length} article(s)</Text>
          </View>
          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>{selectedItems.length}/{cartItems.length}</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Items */}
        {cartItems.map((item, index) => (
          <Animated.View
            key={item.id}
            entering={FadeInDown.delay(index * 100)}
            exiting={FadeOutDown}
            layout={Layout.springify()}
          >
            <AnimatedCard style={styles.cartItem} elevation="sm">
              <View style={styles.itemContent}>
                {/* Checkbox */}
                <TouchableOpacity
                  style={styles.checkbox}
                  onPress={() =>
                    setSelectedItems((items) =>
                      items.includes(item.id) ? items.filter((i) => i !== item.id) : [...items, item.id]
                    )
                  }
                >
                  {selectedItems.includes(item.id) ? (
                    <LinearGradient colors={['#667eea', '#764ba2']} style={styles.checkboxActive}>
                      <IconSymbol name="checkmark" size={14} color="#FFFFFF" />
                    </LinearGradient>
                  ) : (
                    <View style={styles.checkboxInactive} />
                  )}
                </TouchableOpacity>

                {/* Image */}
                <LinearGradient colors={['#f5f7fa', '#c3cfe2']} style={styles.itemImage}>
                  <IconSymbol name="photo" size={32} color="#667eea" />
                </LinearGradient>

                {/* Info */}
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.itemVariant}>{item.variant}</Text>
                  <Text style={styles.itemPrice}>{item.price.toLocaleString()} FC</Text>

                  {/* Quantity */}
                  <View style={styles.quantityControl}>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => updateQuantity(item.id, -1)}
                    >
                      <IconSymbol name="minus" size={14} color="#667eea" />
                    </TouchableOpacity>
                    <Text style={styles.qtyText}>{item.quantity}</Text>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => updateQuantity(item.id, 1)}
                    >
                      <IconSymbol name="plus" size={14} color="#667eea" />
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Delete */}
                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => removeItem(item.id)}
                >
                  <IconSymbol name="xmark" size={18} color={Colors.light.muted} />
                </TouchableOpacity>
              </View>
            </AnimatedCard>
          </Animated.View>
        ))}

        {/* Promo */}
        <AnimatedCard style={styles.promoCard} elevation="sm">
          <View style={styles.promoHeader}>
            <View style={styles.promoIcon}>
              <IconSymbol name="percent" size={16} color="#667eea" />
            </View>
            <Text style={styles.promoTitle}>Code promo</Text>
          </View>

          <View style={styles.promoInputRow}>
            <View style={styles.promoInput}>
              <TextInput
                style={styles.promoTextInput}
                placeholder="Entrer code"
                placeholderTextColor={Colors.light.muted}
                value={promoCode}
                onChangeText={setPromoCode}
                autoCapitalize="characters"
              />
            </View>
            <TouchableOpacity
              style={styles.promoBtnContainer}
              onPress={applyPromo}
              disabled={promoApplied}
            >
              <LinearGradient
                colors={promoApplied ? ['#10B981', '#059669'] : ['#667eea', '#764ba2']}
                style={styles.promoBtn}
              >
                <Text style={styles.promoBtnText}>{promoApplied ? 'OK' : 'OK'}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {promoApplied && (
            <Animated.View entering={FadeInDown} style={styles.promoSuccess}>
              <IconSymbol name="checkmark.circle.fill" size={16} color="#10B981" />
              <Text style={styles.promoSuccessText}>Code UTY2024 (-15%)</Text>
            </Animated.View>
          )}
        </AnimatedCard>

        <View style={{ height: 280 }} />
      </ScrollView>

      {/* Summary */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryLines}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Sous-total ({selectedCartItems.length})</Text>
            <Text style={styles.summaryValue}>{subtotal.toLocaleString()} FC</Text>
          </View>

          {discount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: '#10B981' }]}>Reduction</Text>
              <Text style={[styles.summaryValue, { color: '#10B981' }]}>
                -{discount.toLocaleString()} FC
              </Text>
            </View>
          )}

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Livraison</Text>
            <Text style={styles.summaryValue}>
              {delivery > 0 ? `${delivery.toLocaleString()} FC` : 'Gratuite'}
            </Text>
          </View>
        </View>

        {/* Total */}
        <View style={styles.totalCard}>
          <View>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{total.toLocaleString()} FC</Text>
          </View>
          <TouchableOpacity
            style={styles.checkoutBtnContainer}
            onPress={handleCheckout}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.checkoutBtn}
            >
              <Text style={styles.checkoutText}>Commander</Text>
              <View style={styles.checkoutCount}>
                <Text style={styles.checkoutCountText}>{selectedCartItems.length}</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFB',
  },
  header: {
    paddingTop: Spacing.xxl + 10,
    paddingHorizontal: ContainerPadding.screen,
    paddingBottom: Spacing.xl,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  itemCount: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  headerBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
  },
  headerBadgeText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: ContainerPadding.screen,
  },
  cartItem: {
    marginBottom: MarginSystem.listItem,
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: ContainerPadding.card,
    gap: Spacing.md,
  },
  checkbox: {
    width: 24,
    height: 24,
  },
  checkboxActive: {
    width: 24,
    height: 24,
    borderRadius: Spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxInactive: {
    width: 24,
    height: 24,
    borderRadius: Spacing.sm,
    borderWidth: 2,
    borderColor: Colors.light.border,
    backgroundColor: '#F1F5F9',
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemInfo: {
    flex: 1,
    gap: 4,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  itemVariant: {
    fontSize: 13,
    color: Colors.light.muted,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '900',
    color: '#667eea',
    marginTop: 4,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: Radius.sm,
    padding: 2,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.light.foreground,
    minWidth: 28,
    textAlign: 'center',
  },
  deleteBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  promoCard: {
    padding: ContainerPadding.card,
    marginTop: MarginSystem.group,
  },
  promoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  promoIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#667eea' + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  promoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  promoInputRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  promoInput: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    justifyContent: 'center',
  },
  promoTextInput: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.light.foreground,
    paddingVertical: Spacing.md,
  },
  promoBtnContainer: {
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  promoBtn: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md + 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  promoBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  promoSuccess: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: '#10B981' + '15',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.sm,
    marginTop: Spacing.md,
  },
  promoSuccessText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#10B981',
  },
  summaryContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    padding: ContainerPadding.screen,
    paddingBottom: Spacing.xl,
    ...Shadows.xl,
  },
  summaryLines: {
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 14,
    color: Colors.light.muted,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  totalCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 14,
    color: Colors.light.muted,
    marginBottom: 4,
  },
  totalValue: {
    fontSize: 26,
    fontWeight: '900',
    color: '#667eea',
    letterSpacing: -0.5,
  },
  checkoutBtnContainer: {
    borderRadius: Radius.lg,
    overflow: 'hidden',
    ...Shadows.primary,
  },
  checkoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
  },
  checkoutText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  checkoutCount: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkoutCountText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.light.foreground,
    marginBottom: Spacing.sm,
  },
  emptyText: {
    fontSize: 15,
    color: Colors.light.muted,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  shopBtnContainer: {
    borderRadius: Radius.lg,
    overflow: 'hidden',
    ...Shadows.primary,
  },
  shopBtn: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
  },
  shopBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
