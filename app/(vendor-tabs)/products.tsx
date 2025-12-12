import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Input } from '@/components/ui/input';

export default function VendorProductsScreen() {
  const router = useRouter();
  const [search, setSearch] = React.useState('');

  // Mock data
  const products = [
    { id: '1', name: 'Smartphone XYZ', price: '450000', stock: 12, status: 'active' },
    { id: '2', name: 'Laptop Pro', price: '1200000', stock: 5, status: 'active' },
    { id: '3', name: 'Écouteurs Bluetooth', price: '85000', stock: 0, status: 'inactive' },
    { id: '4', name: 'Montre connectée', price: '320000', stock: 8, status: 'active' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Mes Produits</Text>
        <TouchableOpacity onPress={() => router.push('/seller/create/manual')}>
          <IconSymbol name="plus.circle.fill" size={28} color={RoleColors.vendor} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Input
          placeholder="Rechercher un produit..."
          value={search}
          onChangeText={setSearch}
          leftSlot={<IconSymbol name="magnifyingglass" size={20} color={Colors.light.muted} />}
        />
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{products.length}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{products.filter(p => p.status === 'active').length}</Text>
          <Text style={styles.statLabel}>Actifs</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{products.filter(p => p.stock === 0).length}</Text>
          <Text style={styles.statLabel}>Rupture</Text>
        </View>
      </View>

      {/* Products List */}
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.productCard}
            onPress={() => router.push(`/seller/product/${item.id}`)}
          >
            <View style={styles.productImage}>
              <IconSymbol name="photo" size={32} color={Colors.light.muted} />
            </View>
            <View style={styles.productInfo}>
              <View style={styles.productHeader}>
                <Text style={styles.productName}>{item.name}</Text>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: item.status === 'active' ? '#D1FAE5' : '#FEE2E2' }
                ]}>
                  <Text style={[
                    styles.statusText,
                    { color: item.status === 'active' ? RoleColors.vendor : '#EF4444' }
                  ]}>
                    {item.status === 'active' ? 'Actif' : 'Inactif'}
                  </Text>
                </View>
              </View>
              <Text style={styles.productPrice}>{item.price} FC</Text>
              <View style={styles.stockRow}>
                <IconSymbol name="shippingbox" size={14} color={Colors.light.muted} />
                <Text style={[
                  styles.stockText,
                  item.stock === 0 && styles.stockEmpty
                ]}>
                  Stock: {item.stock}
                </Text>
              </View>
            </View>
            <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  searchContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.light.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: RoleColors.vendor,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.light.muted,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100,
  },
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: Radius.md,
    backgroundColor: Colors.light.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  productInfo: {
    flex: 1,
  },
  productHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: Spacing.sm,
  },
  productName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.light.foreground,
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.sm,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: RoleColors.vendor,
    marginBottom: 4,
  },
  stockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  stockText: {
    fontSize: 13,
    color: Colors.light.muted,
  },
  stockEmpty: {
    color: '#EF4444',
    fontWeight: '600',
  },
});

