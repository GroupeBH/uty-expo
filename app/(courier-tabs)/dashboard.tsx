import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function CourierDashboard() {
  const router = useRouter();
  const [isAvailable, setIsAvailable] = useState(true);
  
  // Mock data - à remplacer par useMissionsQuery plus tard
  const availableMissions = [
    { id: 'M-001', pickup: 'Gombe', delivery: 'Kalamu', distance: '5.2 km', payment: '8 000 FC', priority: 'high' },
    { id: 'M-002', pickup: 'Kinshasa', delivery: 'Lemba', distance: '3.8 km', payment: '6 000 FC', priority: 'normal' },
    { id: 'M-003', pickup: 'Gombe', delivery: 'Limete', distance: '7.1 km', payment: '10 000 FC', priority: 'normal' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Bonjour,</Text>
            <Text style={styles.userName}>Patrick MUKENDI</Text>
          </View>
          <TouchableOpacity style={styles.profileButton}>
            <IconSymbol name="person.fill" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Availability Toggle */}
        <View style={styles.availabilityCard}>
          <View style={styles.availabilityLeft}>
            <View style={[styles.statusDot, isAvailable && styles.statusDotActive]} />
            <Text style={styles.availabilityText}>
              {isAvailable ? 'Disponible pour livraisons' : 'Indisponible'}
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.toggle, isAvailable && styles.toggleActive]}
            onPress={() => setIsAvailable(!isAvailable)}
          >
            <View style={[styles.toggleThumb, isAvailable && styles.toggleThumbActive]} />
          </TouchableOpacity>
        </View>

        {/* Today's Stats */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Livraisons</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>85K</Text>
            <Text style={styles.statLabel}>FC gagnés</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>4.9</Text>
            <Text style={styles.statLabel}>Note</Text>
          </View>
        </View>
      </View>

      {/* Available Missions */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Missions disponibles</Text>
          <TouchableOpacity onPress={() => router.push('/courier')}>
            <Text style={styles.seeAllText}>Tout voir</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.missionsList}>
          {availableMissions.map((mission: any) => (
            <TouchableOpacity
              key={mission.id}
              style={styles.missionCard}
              onPress={() => router.push(`/courier/mission/${mission.id}`)}
            >
              <View style={styles.missionHeader}>
                <Text style={styles.missionId}>{mission.id}</Text>
                {mission.priority === 'high' && (
                  <View style={styles.urgentBadge}>
                    <Text style={styles.urgentText}>Urgent</Text>
                  </View>
                )}
              </View>

              <View style={styles.missionRoute}>
                <View style={styles.routeIndicator}>
                  <View style={styles.pickupDot} />
                  <View style={styles.routeLine} />
                  <IconSymbol name="location.fill" size={12} color="#F97316" />
                </View>
                <View style={styles.routeDetails}>
                  <View style={styles.routePoint}>
                    <Text style={styles.routeLabel}>Récupération</Text>
                    <Text style={styles.routeLocation}>{mission.pickup}</Text>
                  </View>
                  <View style={styles.routePoint}>
                    <Text style={styles.routeLabel}>Livraison</Text>
                    <Text style={styles.routeLocation}>{mission.delivery}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.missionFooter}>
                <Text style={styles.missionDistance}>{mission.distance}</Text>
                <Text style={styles.missionPayment}>{mission.payment}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Weekly Earnings Card */}
      <View style={styles.section}>
        <View style={styles.earningsCard}>
          <View style={styles.earningsHeader}>
            <View>
              <Text style={styles.earningsLabel}>Cette semaine</Text>
              <Text style={styles.earningsValue}>456 000 FC</Text>
            </View>
            <IconSymbol name="trophy.fill" size={32} color="rgba(255, 255, 255, 0.6)" />
          </View>
          <View style={styles.earningsStats}>
            <View style={styles.earningsStat}>
              <Text style={styles.earningsStatLabel}>Livraisons</Text>
              <Text style={styles.earningsStatValue}>64</Text>
            </View>
            <View style={styles.earningsStat}>
              <Text style={styles.earningsStatLabel}>Taux de réussite</Text>
              <Text style={styles.earningsStatValue}>98.5%</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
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
    backgroundColor: RoleColors.courier,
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
  greeting: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  availabilityCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  availabilityLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#6B7280',
  },
  statusDotActive: {
    backgroundColor: '#10B981',
  },
  availabilityText: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  toggle: {
    width: 56,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#6B7280',
    padding: 4,
    justifyContent: 'center',
  },
  toggleActive: {
    backgroundColor: '#10B981',
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: Radius.lg,
    padding: Spacing.sm,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statLabel: {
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
    color: RoleColors.courier,
    fontWeight: '500',
  },
  missionsList: {
    gap: Spacing.md,
  },
  missionCard: {
    backgroundColor: Colors.light.card,
    borderWidth: 2,
    borderColor: Colors.light.border,
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  missionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  missionId: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  urgentBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    backgroundColor: '#FEE2E2',
    borderRadius: Radius.full,
  },
  urgentText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#EF4444',
  },
  missionRoute: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  routeIndicator: {
    alignItems: 'center',
    paddingTop: 4,
  },
  pickupDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#3B82F6',
  },
  routeLine: {
    width: 2,
    height: 32,
    backgroundColor: Colors.light.border,
    marginVertical: 4,
  },
  routeDetails: {
    flex: 1,
    gap: Spacing.sm,
  },
  routePoint: {
    gap: 2,
  },
  routeLabel: {
    fontSize: 11,
    color: Colors.light.muted,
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
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  missionDistance: {
    fontSize: 14,
    color: Colors.light.muted,
  },
  missionPayment: {
    fontSize: 16,
    fontWeight: '600',
    color: RoleColors.courier,
  },
  earningsCard: {
    backgroundColor: RoleColors.courier,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
  },
  earningsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  earningsLabel: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  earningsValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  earningsStats: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  earningsStat: {
    flex: 1,
  },
  earningsStatLabel: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  earningsStatValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});


