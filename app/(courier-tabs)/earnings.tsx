import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function CourierEarningsScreen() {
  const [period, setPeriod] = React.useState<'day' | 'week' | 'month'>('week');

  const earnings = {
    day: { total: '45000', deliveries: 6, tips: '5000' },
    week: { total: '285000', deliveries: 38, tips: '32000' },
    month: { total: '980000', deliveries: 142, tips: '98000' },
  };

  const currentEarnings = earnings[period];

  const transactions = [
    { id: '1', orderId: '#CMD-8923', amount: '8000 FC', date: '11 Déc, 14:30', status: 'completed' },
    { id: '2', orderId: '#CMD-8922', amount: '6500 FC', date: '11 Déc, 12:15', status: 'completed' },
    { id: '3', orderId: '#CMD-8920', amount: '5000 FC', date: '11 Déc, 10:00', status: 'completed' },
    { id: '4', orderId: '#CMD-8919', amount: '7500 FC', date: '10 Déc, 18:45', status: 'pending' },
    { id: '5', orderId: '#CMD-8918', amount: '9000 FC', date: '10 Déc, 16:20', status: 'completed' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Gains</Text>
        <TouchableOpacity>
          <IconSymbol name="arrow.down.circle.fill" size={28} color={RoleColors.courier} />
        </TouchableOpacity>
      </View>

      {/* Period Selector */}
      <View style={styles.periodSelector}>
        {(['day', 'week', 'month'] as const).map((p) => (
          <TouchableOpacity
            key={p}
            style={[styles.periodButton, period === p && styles.periodButtonActive]}
            onPress={() => setPeriod(p)}
          >
            <Text style={[styles.periodText, period === p && styles.periodTextActive]}>
              {p === 'day' ? 'Aujourd\'hui' : p === 'week' ? 'Semaine' : 'Mois'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Earnings Card */}
      <View style={styles.earningsCard}>
        <Text style={styles.earningsLabel}>Total gagné</Text>
        <Text style={styles.earningsValue}>{currentEarnings.total} FC</Text>
        <View style={styles.earningsStats}>
          <View style={styles.earningsStat}>
            <IconSymbol name="shippingbox.fill" size={16} color="rgba(255,255,255,0.8)" />
            <Text style={styles.earningsStatLabel}>{currentEarnings.deliveries} livraisons</Text>
          </View>
          <View style={styles.earningsStat}>
            <IconSymbol name="heart.fill" size={16} color="rgba(255,255,255,0.8)" />
            <Text style={styles.earningsStatLabel}>{currentEarnings.tips} FC pourboires</Text>
          </View>
        </View>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#DBEAFE' }]}>
            <IconSymbol name="chart.line.uptrend.xyaxis" size={24} color={Colors.light.accentBlue} />
          </View>
          <Text style={styles.statValue}>12.5 km</Text>
          <Text style={styles.statLabel}>Distance moy.</Text>
        </View>
        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#D1FAE5' }]}>
            <IconSymbol name="star.fill" size={24} color={RoleColors.vendor} />
          </View>
          <Text style={styles.statValue}>4.8</Text>
          <Text style={styles.statLabel}>Note moyenne</Text>
        </View>
      </View>

      {/* Transactions */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Transactions récentes</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>Tout voir</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.transactions}>
          {transactions.map((transaction) => (
            <View key={transaction.id} style={styles.transactionCard}>
              <View style={styles.transactionLeft}>
                <View
                  style={[
                    styles.transactionIcon,
                    {
                      backgroundColor:
                        transaction.status === 'completed'
                          ? RoleColors.courier + '20'
                          : '#FEF3C7',
                    },
                  ]}
                >
                  <IconSymbol
                    name={transaction.status === 'completed' ? 'checkmark.circle.fill' : 'clock.fill'}
                    size={20}
                    color={transaction.status === 'completed' ? RoleColors.courier : '#F59E0B'}
                  />
                </View>
                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionOrder}>{transaction.orderId}</Text>
                  <Text style={styles.transactionDate}>{transaction.date}</Text>
                </View>
              </View>
              <Text style={styles.transactionAmount}>{transaction.amount}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Payout Button */}
      <TouchableOpacity style={styles.payoutButton}>
        <IconSymbol name="banknote.fill" size={20} color="#FFFFFF" />
        <Text style={styles.payoutText}>Demander un paiement</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    paddingBottom: 100,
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
  periodSelector: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  periodButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.lg,
    backgroundColor: Colors.light.secondary,
    alignItems: 'center',
  },
  periodButtonActive: {
    backgroundColor: RoleColors.courier,
  },
  periodText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.muted,
  },
  periodTextActive: {
    color: '#FFFFFF',
  },
  earningsCard: {
    backgroundColor: RoleColors.courier,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  earningsLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: Spacing.xs,
  },
  earningsValue: {
    fontSize: 40,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: Spacing.lg,
  },
  earningsStats: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  earningsStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  earningsStatLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.light.card,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.light.foreground,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.light.muted,
  },
  section: {
    paddingHorizontal: Spacing.lg,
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
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: RoleColors.courier,
  },
  transactions: {
    gap: Spacing.sm,
  },
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  transactionInfo: {
    gap: 2,
  },
  transactionOrder: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  transactionDate: {
    fontSize: 13,
    color: Colors.light.muted,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: RoleColors.courier,
  },
  payoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: RoleColors.courier,
    marginHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    borderRadius: Radius.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  payoutText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

