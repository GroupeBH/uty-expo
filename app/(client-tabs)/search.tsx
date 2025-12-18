import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Dimensions,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Shadows } from '@/constants/shadows';

const { width } = Dimensions.get('window');
const PRODUCT_CARD_WIDTH = (width - Spacing.lg * 2 - Spacing.md) / 2;

const PRIMARY_COLOR = RoleColors.client;
const PRIMARY_LIGHT = '#60A5FA';
const WARM_ACCENT = '#F59E0B';

const CATEGORIES = [
  { id: 'all', label: 'Tout', icon: 'square.grid.2x2.fill' },
  { id: 'electronics', label: 'Électronique', icon: 'desktopcomputer' },
  { id: 'fashion', label: 'Mode', icon: 'tshirt.fill' },
  { id: 'home', label: 'Maison', icon: 'house.fill' },
  { id: 'beauty', label: 'Beauté', icon: 'sparkles' },
  { id: 'sports', label: 'Sports', icon: 'sportscourt.fill' },
];

const TOP_BRANDS = [
  { id: 'apple', name: 'Apple', logo: null },
  { id: 'samsung', name: 'Samsung', logo: null },
  { id: 'nike', name: 'Nike', logo: null },
  { id: 'adidas', name: 'Adidas', logo: null },
];

const RECENT_SEARCHES = [
  'iPhone 15 Pro',
  'Écouteurs bluetooth',
  'Montre connectée',
  'Sneakers',
];

const PRODUCTS = [
  { id: '1', name: 'iPhone 15 Pro Max 256GB', price: 1850000, oldPrice: 2100000, rating: 4.8, reviews: 256, seller: 'Apple Store', image: null },
  { id: '2', name: 'Samsung Galaxy S24 Ultra', price: 1650000, oldPrice: null, rating: 4.7, reviews: 189, seller: 'Tech Hub', image: null },
  { id: '3', name: 'Écouteurs AirPods Pro 2', price: 385000, oldPrice: 450000, rating: 4.9, reviews: 534, seller: 'Apple Store', image: null },
  { id: '4', name: 'Montre Apple Watch Series 9', price: 680000, oldPrice: null, rating: 4.6, reviews: 198, seller: 'iStore DRC', image: null },
  { id: '5', name: 'MacBook Air M3 13"', price: 2100000, oldPrice: 2400000, rating: 4.9, reviews: 124, seller: 'Apple Store', image: null },
  { id: '6', name: 'Nike Air Force 1 Low', price: 185000, oldPrice: null, rating: 4.5, reviews: 342, seller: 'Sneaker World', image: null },
  { id: '7', name: 'Sac Gucci Marmont', price: 2850000, oldPrice: null, rating: 4.8, reviews: 67, seller: 'Luxury Shop', image: null },
  { id: '8', name: 'Sony WH-1000XM5', price: 520000, oldPrice: 620000, rating: 4.7, reviews: 289, seller: 'Audio Pro', image: null },
];

export default function SearchScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'popular' | 'price_asc' | 'price_desc' | 'newest'>('popular');
  const [isFocused, setIsFocused] = useState(false);

  const filteredProducts = PRODUCTS.filter((p) => 
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const clearSearch = () => {
    setSearch('');
    setIsFocused(false);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient 
        colors={[PRIMARY_COLOR, PRIMARY_LIGHT]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <View style={styles.searchBarContainer}>
          <View style={styles.searchBar}>
            <IconSymbol name="magnifyingglass" size={20} color={Colors.light.mutedForeground} />
            <TextInput
              style={styles.searchInput}
              placeholder="Rechercher un produit..."
              placeholderTextColor={Colors.light.mutedForeground}
              value={search}
              onChangeText={setSearch}
              onFocus={() => setIsFocused(true)}
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={clearSearch}>
                <IconSymbol name="xmark.circle.fill" size={20} color={Colors.light.mutedForeground} />
              </TouchableOpacity>
            )}
          </View>
          {isFocused && (
            <TouchableOpacity onPress={() => { setSearch(''); setIsFocused(false); }}>
              <Text style={styles.cancelButton}>Annuler</Text>
            </TouchableOpacity>
          )}
        </View>
      </LinearGradient>

      {/* Search Suggestions (when focused and no results) */}
      {isFocused && search.length === 0 ? (
        <ScrollView style={styles.suggestionsContainer} showsVerticalScrollIndicator={false}>
          {/* Recent Searches */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recherches récentes</Text>
              <TouchableOpacity>
                <Text style={[styles.clearText, { color: PRIMARY_COLOR }]}>Effacer</Text>
              </TouchableOpacity>
            </View>
            {RECENT_SEARCHES.map((term, index) => (
              <TouchableOpacity 
                key={index} 
                style={styles.recentItem}
                onPress={() => setSearch(term)}
              >
                <IconSymbol name="clock.fill" size={18} color={Colors.light.muted} />
                <Text style={styles.recentText}>{term}</Text>
                <IconSymbol name="arrow.right" size={16} color={Colors.light.muted} />
              </TouchableOpacity>
            ))}
          </View>

          {/* Top Brands */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Marques populaires</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.brandsScroll}>
              {TOP_BRANDS.map((brand) => (
                <TouchableOpacity key={brand.id} style={styles.brandCard}>
                  <View style={[styles.brandLogo, { backgroundColor: PRIMARY_COLOR + '15' }]}>
                    <IconSymbol name="storefront.fill" size={24} color={PRIMARY_COLOR} />
                  </View>
                  <Text style={styles.brandName}>{brand.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Trending Categories */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Catégories tendances</Text>
            <View style={styles.trendingGrid}>
              {CATEGORIES.slice(1).map((cat) => (
                <TouchableOpacity 
                  key={cat.id} 
                  style={[styles.trendingCard, { backgroundColor: PRIMARY_COLOR + '10' }]}
                  onPress={() => { setActiveCategory(cat.id); setIsFocused(false); }}
                >
                  <IconSymbol name={cat.icon as any} size={24} color={PRIMARY_COLOR} />
                  <Text style={styles.trendingText}>{cat.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
      ) : (
        <>
          {/* Categories Filter */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryChip,
                  activeCategory === cat.id && [styles.categoryChipActive, { backgroundColor: PRIMARY_COLOR }],
                ]}
                onPress={() => setActiveCategory(cat.id)}
              >
                <IconSymbol 
                  name={cat.icon as any} 
                  size={16} 
                  color={activeCategory === cat.id ? '#FFFFFF' : Colors.light.muted} 
                />
                <Text
                  style={[
                    styles.categoryText,
                    activeCategory === cat.id && styles.categoryTextActive,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Results Header */}
          <View style={styles.resultsHeader}>
            <Text style={styles.resultsCount}>
              {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''}
            </Text>
            <View style={styles.resultsActions}>
              <TouchableOpacity 
                style={styles.sortButton}
                onPress={() => setShowFilters(true)}
              >
                <IconSymbol name="line.3.horizontal.decrease.circle.fill" size={22} color={PRIMARY_COLOR} />
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.viewModeButton}
                onPress={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              >
                <IconSymbol 
                  name={viewMode === 'grid' ? 'list.bullet' : 'square.grid.2x2.fill'} 
                  size={22} 
                  color={Colors.light.foreground} 
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Products Grid/List */}
          <FlatList
            data={filteredProducts}
            keyExtractor={(item) => item.id}
            numColumns={viewMode === 'grid' ? 2 : 1}
            key={viewMode}
            columnWrapperStyle={viewMode === 'grid' ? styles.gridRow : undefined}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              viewMode === 'grid' ? (
                <TouchableOpacity
                  style={styles.productCard}
                  onPress={() => router.push(`/product/${item.id}`)}
                >
                  <TouchableOpacity style={styles.favoriteButton}>
                    <IconSymbol name="heart" size={18} color={Colors.light.muted} />
                  </TouchableOpacity>
                  {item.oldPrice && (
                    <View style={[styles.saleBadge, { backgroundColor: WARM_ACCENT }]}>
                      <Text style={styles.saleText}>
                        -{Math.round((1 - item.price / item.oldPrice) * 100)}%
                      </Text>
                    </View>
                  )}
                  <View style={styles.productImage}>
                    <IconSymbol name="photo" size={40} color={PRIMARY_COLOR} />
                  </View>
                  <View style={styles.productInfo}>
                    <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
                    <View style={styles.productRating}>
                      <IconSymbol name="star.fill" size={12} color={WARM_ACCENT} />
                      <Text style={styles.ratingText}>{item.rating}</Text>
                      <Text style={styles.reviewsText}>({item.reviews})</Text>
                    </View>
                    <View style={styles.priceRow}>
                      <Text style={[styles.productPrice, { color: PRIMARY_COLOR }]}>
                        {(item.price / 1000).toFixed(0)}K FC
                      </Text>
                      {item.oldPrice && (
                        <Text style={styles.oldPrice}>{(item.oldPrice / 1000).toFixed(0)}K</Text>
                      )}
                    </View>
                    <TouchableOpacity style={[styles.addButton, { backgroundColor: PRIMARY_COLOR }]}>
                      <IconSymbol name="plus" size={16} color="#FFFFFF" />
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={styles.listCard}
                  onPress={() => router.push(`/product/${item.id}`)}
                >
                  <View style={styles.listImage}>
                    <IconSymbol name="photo" size={32} color={PRIMARY_COLOR} />
                  </View>
                  <View style={styles.listInfo}>
                    <Text style={styles.listName} numberOfLines={2}>{item.name}</Text>
                    <Text style={styles.listSeller}>{item.seller}</Text>
                    <View style={styles.productRating}>
                      <IconSymbol name="star.fill" size={12} color={WARM_ACCENT} />
                      <Text style={styles.ratingText}>{item.rating}</Text>
                      <Text style={styles.reviewsText}>({item.reviews} avis)</Text>
                    </View>
                    <View style={styles.listPriceRow}>
                      <Text style={[styles.listPrice, { color: PRIMARY_COLOR }]}>
                        {(item.price / 1000).toFixed(0)}K FC
                      </Text>
                      {item.oldPrice && (
                        <Text style={styles.listOldPrice}>{(item.oldPrice / 1000).toFixed(0)}K FC</Text>
                      )}
                    </View>
                  </View>
                  <TouchableOpacity style={[styles.listCartButton, { backgroundColor: PRIMARY_COLOR + '15' }]}>
                    <IconSymbol name="cart.fill" size={20} color={PRIMARY_COLOR} />
                  </TouchableOpacity>
                </TouchableOpacity>
              )
            )}
          />
        </>
      )}

      {/* Filter Modal */}
      <Modal
        visible={showFilters}
        animationType="slide"
        transparent
        onRequestClose={() => setShowFilters(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filtres et tri</Text>
              <TouchableOpacity onPress={() => setShowFilters(false)}>
                <IconSymbol name="xmark" size={24} color={Colors.light.foreground} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              {/* Sort */}
              <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Trier par</Text>
                {[
                  { id: 'popular', label: 'Popularité' },
                  { id: 'price_asc', label: 'Prix croissant' },
                  { id: 'price_desc', label: 'Prix décroissant' },
                  { id: 'newest', label: 'Plus récents' },
                ].map((option) => (
                  <TouchableOpacity
                    key={option.id}
                    style={styles.sortOption}
                    onPress={() => setSortBy(option.id as any)}
                  >
                    <Text style={styles.sortOptionText}>{option.label}</Text>
                    <View style={[
                      styles.radio,
                      sortBy === option.id && [styles.radioActive, { borderColor: PRIMARY_COLOR }],
                    ]}>
                      {sortBy === option.id && <View style={[styles.radioInner, { backgroundColor: PRIMARY_COLOR }]} />}
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity 
                style={styles.resetButton}
                onPress={() => setSortBy('popular')}
              >
                <Text style={styles.resetButtonText}>Réinitialiser</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.applyButton, { backgroundColor: PRIMARY_COLOR }]}
                onPress={() => setShowFilters(false)}
              >
                <Text style={styles.applyButtonText}>Appliquer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xxl + 24,
    paddingBottom: Spacing.lg,
    borderBottomLeftRadius: Radius.xxl,
    borderBottomRightRadius: Radius.xxl,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.xl,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    gap: Spacing.sm,
    ...Shadows.xs,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: Colors.light.foreground,
    paddingVertical: 4,
    fontWeight: '500',
  },
  cancelButton: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  suggestionsContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  section: {
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  clearText: {
    fontSize: 14,
    fontWeight: '600',
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    gap: Spacing.md,
  },
  recentText: {
    flex: 1,
    fontSize: 15,
    color: Colors.light.foreground,
    fontWeight: '500',
  },
  brandsScroll: {
    marginTop: Spacing.sm,
  },
  brandCard: {
    alignItems: 'center',
    marginRight: Spacing.lg,
    gap: Spacing.sm,
  },
  brandLogo: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandName: {
    fontSize: 13,
    color: Colors.light.foreground,
    fontWeight: '600',
  },
  trendingGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginTop: Spacing.sm,
  },
  trendingCard: {
    width: (width - Spacing.lg * 2 - Spacing.md * 2) / 3,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  trendingText: {
    fontSize: 12,
    color: Colors.light.foreground,
    fontWeight: '600',
    textAlign: 'center',
  },
  categoriesScroll: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
    backgroundColor: '#FFFFFF',
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    backgroundColor: Colors.light.secondary,
    marginRight: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  categoryChipActive: {
    borderColor: 'transparent',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.muted,
  },
  categoryTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  resultsCount: {
    fontSize: 14,
    color: Colors.light.muted,
    fontWeight: '500',
  },
  resultsActions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  sortButton: {
    padding: 4,
  },
  viewModeButton: {
    padding: 4,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100,
  },
  gridRow: {
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  productCard: {
    width: PRODUCT_CARD_WIDTH,
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.light.border,
    ...Shadows.sm,
  },
  favoriteButton: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
    ...Shadows.sm,
  },
  saleBadge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.md,
    zIndex: 1,
    ...Shadows.sm,
  },
  saleText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  productImage: {
    width: '100%',
    height: 140,
    backgroundColor: Colors.light.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productInfo: {
    padding: Spacing.md,
    position: 'relative',
  },
  productName: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.foreground,
    height: 36,
    marginBottom: 4,
  },
  productRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Spacing.xs,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  reviewsText: {
    fontSize: 12,
    color: Colors.light.muted,
    fontWeight: '500',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  oldPrice: {
    fontSize: 12,
    color: Colors.light.muted,
    textDecorationLine: 'line-through',
    fontWeight: '500',
  },
  addButton: {
    position: 'absolute',
    bottom: Spacing.md,
    right: Spacing.md,
    width: 32,
    height: 32,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  listCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.xl,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
    gap: Spacing.md,
    ...Shadows.sm,
  },
  listImage: {
    width: 100,
    height: 100,
    borderRadius: Radius.lg,
    backgroundColor: Colors.light.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  listName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  listSeller: {
    fontSize: 13,
    color: Colors.light.muted,
    fontWeight: '500',
  },
  listPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  listPrice: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  listOldPrice: {
    fontSize: 14,
    color: Colors.light.muted,
    textDecorationLine: 'line-through',
    fontWeight: '500',
  },
  listCartButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.light.foreground,
    letterSpacing: -0.3,
  },
  modalBody: {
    padding: Spacing.lg,
  },
  filterSection: {
    marginBottom: Spacing.xl,
  },
  filterLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.light.foreground,
    marginBottom: Spacing.md,
  },
  sortOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  sortOptionText: {
    fontSize: 15,
    color: Colors.light.foreground,
    fontWeight: '500',
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.light.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioActive: {},
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  modalFooter: {
    flexDirection: 'row',
    padding: Spacing.lg,
    gap: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  resetButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.light.border,
    alignItems: 'center',
  },
  resetButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  applyButton: {
    flex: 2,
    paddingVertical: Spacing.md,
    borderRadius: Radius.xl,
    alignItems: 'center',
    ...Shadows.sm,
  },
  applyButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
