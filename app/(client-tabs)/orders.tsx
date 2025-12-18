import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Shadows } from '@/constants/shadows';

const PRIMARY_COLOR = RoleColors.client;
const PRIMARY_LIGHT = '#60A5FA';

type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; icon: string }> = {
  pending: { label: 'En attente', color: '#F59E0B', icon: 'clock.fill' },
  confirmed: { label: 'Confirmée', color: PRIMARY_COLOR, icon: 'checkmark.circle.fill' },
  processing: { label: 'En préparation', color: '#8B5CF6', icon: 'shippingbox.fill' },
  shipped: { label: 'En livraison', color: RoleColors.courier, icon: 'truck.box.fill' },
  delivered: { label: 'Livrée', color: '#10B981', icon: 'checkmark.circle.fill' },
  cancelled: { label: 'Annulée', color: '#EF4444', icon: 'xmark.circle.fill' },
};

const MOCK_ORDERS = [
  {
    id: 'UTY-2024-001',
    date: '12 Dec 2024',
    status: 'shipped' as OrderStatus,
    total: 2235000,
    items: [
      { id: '1', name: 'iPhone 15 Pro Max', quantity: 1, price: 1850000, image: null },
      { id: '2', name: 'AirPods Pro 2', quantity: 1, price: 385000, image: null },
    ],
    tracking: {
      courier: 'Jean Mukendi',
      phone: '+243 812 345 678',
      eta: '14:30',
    },
  },
  {
    id: 'UTY-2024-002',
    date: '10 Dec 2024',
    status: 'delivered' as OrderStatus,
    total: 520000,
    items: [
      { id: '3', name: 'Sony WH-1000XM5', quantity: 1, price: 520000, image: null },
    ],
  },
  {
    id: 'UTY-2024-003',
    date: '8 Dec 2024',
    status: 'processing' as OrderStatus,
    total: 185000,
    items: [
      { id: '4', name: 'Nike Air Force 1', quantity: 1, price: 185000, image: null },
    ],
  },
  {
    id: 'UTY-2024-004',
    date: '5 Dec 2024',
    status: 'cancelled' as OrderStatus,
    total: 95000,
    items: [
      { id: '5', name: 'Coque iPhone', quantity: 1, price: 95000, image: null },
    ],
  },
];

const TABS = [
  { id: 'all', label: 'Toutes' },
  { id: 'pending', label: 'En cours' },
  { id: 'delivered', label: 'Livrées' },
  { id: 'cancelled', label: 'Annulées' },
];

export default function OrdersScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('all');

  const filteredOrders = MOCK_ORDERS.filter(order => {
    if (activeTab === 'all') return true;
    if (activeTab === 'pending') return ['pending', 'confirmed', 'processing', 'shipped'].includes(order.status);
    if (activeTab === 'delivered') return order.status === 'delivered';
    if (activeTab === 'cancelled') return order.status === 'cancelled';
    return true;
  });

  const renderOrder = ({ item: order }: { item: typeof MOCK_ORDERS[0] }) => {
    const statusConfig = STATUS_CONFIG[order.status];
    
    return (
      <TouchableOpacity
        style={styles.orderCard}
        onPress={() => router.push(`/orders/${order.id}`)}
      >
        {/* Header */}
        <View style={styles.orderHeader}>
          <View>
            <Text style={styles.orderId}>{order.id}</Text>
            <Text style={styles.orderDate}>{order.date}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusConfig.color + '15' }]}>
            <IconSymbol name={statusConfig.icon as any} size={14} color={statusConfig.color} />
            <Text style={[styles.statusText, { color: statusConfig.color }]}>
              {statusConfig.label}
            </Text>
          </View>
        </View>

        {/* Items Preview */}
        <View style={styles.itemsPreview}>
          {order.items.slice(0, 2).map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <View style={styles.itemImage}>
                <IconSymbol name="photo" size={18} color={PRIMARY_COLOR} />
              </View>
              <View style={styles.itemDetails}>
                <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.itemMeta}>Qté: {item.quantity}</Text>
              </View>
              <Text style={styles.itemPrice}>{(item.price / 1000).toFixed(0)}K</Text>
            </View>
          ))}
          {order.items.length > 2 && (
            <Text style={styles.moreItems}>+{order.items.length - 2} autre(s) article(s)</Text>
          )}
        </View>

        {/* Tracking Info (if shipped) */}
        {order.status === 'shipped' && order.tracking && (
          <View style={styles.trackingCard}>
            <View style={styles.trackingInfo}>
              <View style={styles.courierAvatar}>
                <IconSymbol name="person.fill" size={16} color="#FFFFFF" />
              </View>
              <View style={styles.courierDetails}>
                <Text style={styles.courierName}>{order.tracking.courier}</Text>
                <Text style={styles.eta}>Arrivée estimée: {order.tracking.eta}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.callBtn}>
              <IconSymbol name="phone.fill" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        )}

        {/* Footer */}
        <View style={styles.orderFooter}>
          <Text style={styles.totalLabel}>{order.items.length} article(s)</Text>
          <Text style={[styles.totalValue, { color: PRIMARY_COLOR }]}>{(order.total / 1000).toFixed(0)}K FC</Text>
        </View>

        {/* Timeline indicator */}
        {['pending', 'confirmed', 'processing', 'shipped'].includes(order.status) && (
          <View style={styles.timeline}>
            {['pending', 'confirmed', 'processing', 'shipped', 'delivered'].map((step, index) => {
              const stepIndex = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'].indexOf(order.status);
              const isCompleted = index <= stepIndex;
              const isCurrent = index === stepIndex;
              
              return (
                <View key={step} style={styles.timelineStep}>
                  <View style={[
                    styles.timelineDot,
                    isCompleted && { backgroundColor: PRIMARY_COLOR },
                    isCurrent && styles.timelineDotCurrent,
                  ]} />
                  {index < 4 && (
                    <View style={[
                      styles.timelineLine,
                      isCompleted && index < stepIndex && { backgroundColor: PRIMARY_COLOR },
                    ]} />
                  )}
                </View>
              );
            })}
          </View>
        )}
      </TouchableOpacity>
    );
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
        <Text style={styles.title}>Mes Commandes</Text>
        <Text style={styles.subtitle}>{filteredOrders.length} commande(s)</Text>
      </LinearGradient>

      {/* Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsContainer}
      >
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[
              styles.tab,
              activeTab === tab.id && styles.tabActive,
            ]}
            onPress={() => setActiveTab(tab.id)}
          >
            <Text style={[
              styles.tabText,
              activeTab === tab.id && styles.tabTextActive,
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Orders List */}
      <FlatList
        data={filteredOrders}
        keyExtractor={(order) => order.id}
        renderItem={renderOrder}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <View style={[styles.emptyIcon, { backgroundColor: PRIMARY_COLOR + '15' }]}>
              <IconSymbol name="shippingbox.fill" size={48} color={PRIMARY_COLOR} />
            </View>
            <Text style={styles.emptyTitle}>Aucune commande</Text>
            <Text style={styles.emptyText}>
              Vos commandes apparaîtront ici
            </Text>
          </View>
        }
      />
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
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
    fontWeight: '500',
  },
  tabsContainer: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
    backgroundColor: '#FFFFFF',
  },
  tab: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    backgroundColor: Colors.light.secondary,
    marginRight: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  tabActive: {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.muted,
  },
  tabTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  listContent: {
    padding: Spacing.lg,
    paddingBottom: 100,
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
    ...Shadows.sm,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  orderDate: {
    fontSize: 13,
    color: Colors.light.muted,
    marginTop: 2,
    fontWeight: '500',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  itemsPreview: {
    gap: Spacing.sm,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  itemImage: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: PRIMARY_COLOR + '10',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  itemMeta: {
    fontSize: 12,
    color: Colors.light.muted,
    fontWeight: '500',
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  moreItems: {
    fontSize: 13,
    color: PRIMARY_COLOR,
    fontWeight: '600',
  },
  trackingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: RoleColors.courier + '10',
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginTop: Spacing.md,
  },
  trackingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  courierAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: RoleColors.courier,
    justifyContent: 'center',
    alignItems: 'center',
  },
  courierDetails: {
    gap: 2,
  },
  courierName: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  eta: {
    fontSize: 12,
    color: RoleColors.courier,
    fontWeight: '600',
  },
  callBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: RoleColors.courier,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  totalLabel: {
    fontSize: 14,
    color: Colors.light.muted,
    fontWeight: '500',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  timeline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  timelineStep: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.light.border,
  },
  timelineDotCurrent: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  timelineLine: {
    flex: 1,
    height: 2,
    backgroundColor: Colors.light.border,
    marginHorizontal: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl * 2,
  },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.light.foreground,
    marginBottom: Spacing.xs,
    letterSpacing: -0.3,
  },
  emptyText: {
    fontSize: 15,
    color: Colors.light.muted,
    fontWeight: '500',
  },
});
