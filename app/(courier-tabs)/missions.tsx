import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

type Mission = {
  id: string;
  orderId: string;
  pickup: string;
  delivery: string;
  distance: string;
  payment: string;
  status: 'available' | 'in_progress' | 'completed';
  urgent?: boolean;
};

export default function CourierMissionsScreen() {
  const router = useRouter();
  const [filter, setFilter] = React.useState<'all' | 'available' | 'in_progress' | 'completed'>('all');

  // Mock data
  const missions: Mission[] = [
    {
      id: '1',
      orderId: '#CMD-8923',
      pickup: 'Boutique Fashion Plus, Gombe',
      delivery: 'Av. Colonel Mondjiba, Ngaliema',
      distance: '12.5 km',
      payment: '8000 FC',
      status: 'available',
      urgent: true,
    },
    {
      id: '2',
      orderId: '#CMD-8924',
      pickup: 'Marché Central, Kinshasa',
      delivery: 'Av. Sendwe, Lingwala',
      distance: '5.2 km',
      payment: '5000 FC',
      status: 'in_progress',
    },
    {
      id: '3',
      orderId: '#CMD-8920',
      pickup: 'Supermarché OK, Gombe',
      delivery: 'Av. Kasavubu, Kalamu',
      distance: '8.0 km',
      payment: '6500 FC',
      status: 'completed',
    },
  ];

  const filteredMissions = missions.filter((m) => filter === 'all' || m.status === filter);

  const getStatusInfo = (status: Mission['status']) => {
    switch (status) {
      case 'available':
        return { label: 'Disponible', color: Colors.light.accentBlue, bg: '#DBEAFE' };
      case 'in_progress':
        return { label: 'En cours', color: RoleColors.courier, bg: RoleColors.courier + '20' };
      case 'completed':
        return { label: 'Terminée', color: RoleColors.vendor, bg: '#D1FAE5' };
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Mes Missions</Text>
        <TouchableOpacity>
          <IconSymbol name="line.3.horizontal.decrease.circle.fill" size={28} color={RoleColors.courier} />
        </TouchableOpacity>
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        {(['all', 'available', 'in_progress', 'completed'] as const).map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterChip, filter === f && styles.filterChipActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f === 'all' ? 'Toutes' : f === 'available' ? 'Disponibles' : f === 'in_progress' ? 'En cours' : 'Terminées'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Missions List */}
      <FlatList
        data={filteredMissions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <IconSymbol name="tray.fill" size={48} color={Colors.light.muted} />
            <Text style={styles.emptyText}>Aucune mission pour le moment</Text>
          </View>
        }
        renderItem={({ item }) => {
          const statusInfo = getStatusInfo(item.status);
          return (
            <TouchableOpacity
              style={styles.missionCard}
              onPress={() => router.push(`/courier/mission/${item.id}`)}
            >
              {/* Header */}
              <View style={styles.missionHeader}>
                <Text style={styles.missionId}>{item.orderId}</Text>
                <View style={styles.badges}>
                  {item.urgent && (
                    <View style={styles.urgentBadge}>
                      <Text style={styles.urgentText}>Urgent</Text>
                    </View>
                  )}
                  <View style={[styles.statusBadge, { backgroundColor: statusInfo.bg }]}>
                    <Text style={[styles.statusText, { color: statusInfo.color }]}>
                      {statusInfo.label}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Route */}
              <View style={styles.route}>
                <View style={styles.routeIndicator}>
                  <View style={styles.pickupDot} />
                  <View style={styles.routeLine} />
                  <View style={styles.deliveryDot} />
                </View>
                <View style={styles.routeDetails}>
                  <View style={styles.routePoint}>
                    <Text style={styles.routeLabel}>Ramassage</Text>
                    <Text style={styles.routeLocation}>{item.pickup}</Text>
                  </View>
                  <View style={styles.routePoint}>
                    <Text style={styles.routeLabel}>Livraison</Text>
                    <Text style={styles.routeLocation}>{item.delivery}</Text>
                  </View>
                </View>
              </View>

              {/* Footer */}
              <View style={styles.missionFooter}>
                <View style={styles.footerInfo}>
                  <IconSymbol name="location.fill" size={14} color={Colors.light.muted} />
                  <Text style={styles.missionDistance}>{item.distance}</Text>
                </View>
                <Text style={styles.missionPayment}>{item.payment}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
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
  filtersContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    backgroundColor: Colors.light.secondary,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  filterChipActive: {
    backgroundColor: RoleColors.courier,
    borderColor: RoleColors.courier,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.light.muted,
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100,
  },
  missionCard: {
    backgroundColor: Colors.light.card,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.light.border,
  },
  missionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  missionId: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  badges: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  urgentBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    backgroundColor: '#FEE2E2',
    borderRadius: Radius.sm,
  },
  urgentText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#EF4444',
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.sm,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  route: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  routeIndicator: {
    alignItems: 'center',
    paddingTop: 4,
  },
  pickupDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.light.accentBlue,
  },
  routeLine: {
    width: 2,
    height: 32,
    backgroundColor: Colors.light.border,
    marginVertical: 4,
  },
  deliveryDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: RoleColors.courier,
  },
  routeDetails: {
    flex: 1,
    gap: Spacing.md,
  },
  routePoint: {
    gap: 2,
  },
  routeLabel: {
    fontSize: 11,
    color: Colors.light.muted,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  routeLocation: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.light.foreground,
  },
  missionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  footerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  missionDistance: {
    fontSize: 14,
    color: Colors.light.muted,
    fontWeight: '500',
  },
  missionPayment: {
    fontSize: 18,
    fontWeight: '700',
    color: RoleColors.courier,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl * 2,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.light.muted,
    marginTop: Spacing.md,
  },
});

