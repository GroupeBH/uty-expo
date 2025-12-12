import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Card } from '@/components/ui/card';

export default function VendorDashboard() {
  const router = useRouter();
  
  // Mock data - à remplacer par useSellerOrdersQuery plus tard
  const orders = [
    { id: '001', status: 'pending', customer: 'Jean K.', amount: '450 000', items: 2 },
    { id: '002', status: 'processing', customer: 'Marie L.', amount: '125 000', items: 1 },
    { id: '003', status: 'shipped', customer: 'Paul M.', amount: '680 000', items: 3 },
  ];

  const quickActions = [
    {
      id: 'add-product',
      label: 'Ajouter produit',
      icon: 'plus.circle.fill' as const,
      color: '#3B82F6',
      route: '/seller/create/manual',
    },
    {
      id: 'orders',
      label: 'Commandes',
      icon: 'bag.fill' as const,
      color: '#F97316',
      route: '/seller/orders',
    },
    {
      id: 'stock',
      label: 'Stock',
      icon: 'shippingbox.fill' as const,
      color: '#8B5CF6',
      route: '/seller/inventory',
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: 'chart.bar.fill' as const,
      color: '#10B981',
      route: '/seller/analytics',
    },
  ];

  const recentOrders = orders?.slice(0, 3) || [];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.subtitle}>Tableau de bord vendeur</Text>
            <Text style={styles.title}>Boutique UTY Shop</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <IconSymbol name="bell.fill" size={20} color="#FFFFFF" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>5</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Ventes aujourd'hui</Text>
            <Text style={styles.statValue}>850 000 FC</Text>
            <Text style={styles.statChange}>↗ +12%</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Commandes</Text>
            <Text style={styles.statValue}>24</Text>
            <Text style={styles.statChange}>5 en attente</Text>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Actions rapides</Text>
        <View style={styles.actionsGrid}>
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={styles.actionCard}
              onPress={() => router.push(action.route as any)}
            >
              <View style={[styles.actionIcon, { backgroundColor: action.color + '20' }]}>
                <IconSymbol name={action.icon} size={24} color={action.color} />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Recent Orders */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Commandes récentes</Text>
          <TouchableOpacity onPress={() => router.push('/seller/orders')}>
            <Text style={styles.seeAllText}>Tout voir</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.ordersList}>
          {recentOrders.map((order: any) => (
            <TouchableOpacity
              key={order.id}
              style={styles.orderCard}
              onPress={() => router.push(`/seller/orders/${order.id}`)}
            >
              <View style={styles.orderHeader}>
                <Text style={styles.orderId}>#{order.id}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) + '20' }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
                    {getStatusLabel(order.status)}
                  </Text>
                </View>
              </View>
              <View style={styles.orderInfo}>
                <Text style={styles.orderCustomer}>
                  {order.customer} • {order.items} article(s)
                </Text>
                <Text style={styles.orderAmount}>{order.amount} FC</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Training Section */}
      <View style={styles.section}>
        <TouchableOpacity
          style={styles.trainingCard}
          onPress={() => router.push('/seller/training')}
        >
          <View style={styles.trainingIcon}>
            <IconSymbol name="play.circle.fill" size={24} color="#FFFFFF" />
          </View>
          <View style={styles.trainingContent}>
            <Text style={styles.trainingTitle}>Formation numérique</Text>
            <Text style={styles.trainingDescription}>
              Apprenez à optimiser vos ventes en ligne
            </Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '60%' }]} />
            </View>
            <Text style={styles.progressText}>60% complété</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function getStatusColor(status: string): string {
  switch (status) {
    case 'pending':
      return '#F59E0B';
    case 'processing':
      return Colors.light.accentBlue;
    case 'shipped':
      return RoleColors.vendor;
    default:
      return Colors.light.muted;
  }
}

function getStatusLabel(status: string): string {
  switch (status) {
    case 'pending':
      return 'En attente';
    case 'processing':
      return 'En préparation';
    case 'shipped':
      return 'Expédié';
    default:
      return status;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    paddingBottom: Spacing.xxl * 2,
  },
  header: {
    backgroundColor: RoleColors.vendor,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.lg,
    borderBottomLeftRadius: Radius.xl,
    borderBottomRightRadius: Radius.xl,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statChange: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    marginBottom: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  seeAllText: {
    fontSize: 14,
    color: RoleColors.vendor,
    fontWeight: '500',
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  actionCard: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: Radius.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionLabel: {
    fontSize: 11,
    color: Colors.light.foreground,
    textAlign: 'center',
  },
  ordersList: {
    gap: Spacing.md,
  },
  orderCard: {
    backgroundColor: Colors.light.card,
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '500',
  },
  orderInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderCustomer: {
    fontSize: 14,
    color: Colors.light.muted,
  },
  orderAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: RoleColors.vendor,
  },
  trainingCard: {
    flexDirection: 'row',
    backgroundColor: '#8B5CF6',
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  trainingIcon: {
    width: 48,
    height: 48,
    borderRadius: Radius.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  trainingContent: {
    flex: 1,
  },
  trainingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  trainingDescription: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: Spacing.sm,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: Radius.full,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.full,
  },
  progressText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
});


