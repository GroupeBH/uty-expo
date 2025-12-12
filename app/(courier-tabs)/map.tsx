import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function CourierMapScreen() {
  const [isTracking, setIsTracking] = React.useState(false);

  return (
    <View style={styles.container}>
      {/* Map Placeholder */}
      <View style={styles.mapPlaceholder}>
        <IconSymbol name="map.fill" size={64} color={Colors.light.muted} />
        <Text style={styles.placeholderText}>Carte interactive</Text>
        <Text style={styles.placeholderSubtext}>
          Intégration MapBox ou Google Maps à venir
        </Text>
      </View>

      {/* Tracking Toggle */}
      <View style={styles.overlay}>
        <TouchableOpacity
          style={[styles.trackingButton, isTracking && styles.trackingButtonActive]}
          onPress={() => setIsTracking(!isTracking)}
        >
          <IconSymbol
            name={isTracking ? 'location.fill' : 'location'}
            size={24}
            color={isTracking ? '#FFFFFF' : RoleColors.courier}
          />
          <Text style={[styles.trackingText, isTracking && styles.trackingTextActive]}>
            {isTracking ? 'Suivi actif' : 'Activer le suivi'}
          </Text>
        </TouchableOpacity>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton}>
            <IconSymbol name="location.north.line.fill" size={24} color={RoleColors.courier} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <IconSymbol name="minus.magnifyingglass" size={24} color={RoleColors.courier} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <IconSymbol name="plus.magnifyingglass" size={24} color={RoleColors.courier} />
          </TouchableOpacity>
        </View>

        {/* Current Mission Card (if active) */}
        <View style={styles.missionCard}>
          <View style={styles.missionHeader}>
            <Text style={styles.missionTitle}>Mission en cours</Text>
            <View style={styles.timeBadge}>
              <IconSymbol name="clock.fill" size={12} color={RoleColors.courier} />
              <Text style={styles.timeText}>15 min</Text>
            </View>
          </View>
          <View style={styles.missionRoute}>
            <View style={styles.routeStep}>
              <View style={[styles.routeDot, { backgroundColor: Colors.light.accentBlue }]} />
              <Text style={styles.routeText}>Boutique Fashion Plus, Gombe</Text>
            </View>
            <View style={styles.routeLine} />
            <View style={styles.routeStep}>
              <View style={[styles.routeDot, { backgroundColor: RoleColors.courier }]} />
              <Text style={styles.routeText}>Av. Colonel Mondjiba, Ngaliema</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.navigateButton}>
            <IconSymbol name="arrow.triangle.turn.up.right.circle.fill" size={20} color="#FFFFFF" />
            <Text style={styles.navigateText}>Naviguer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.light.secondary,
  },
  placeholderText: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.light.foreground,
    marginTop: Spacing.lg,
  },
  placeholderSubtext: {
    fontSize: 14,
    color: Colors.light.muted,
    marginTop: Spacing.xs,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    padding: Spacing.xl,
    justifyContent: 'space-between',
  },
  trackingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
    marginTop: Spacing.xxl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  trackingButtonActive: {
    backgroundColor: RoleColors.courier,
  },
  trackingText: {
    fontSize: 15,
    fontWeight: '600',
    color: RoleColors.courier,
  },
  trackingTextActive: {
    color: '#FFFFFF',
  },
  quickActions: {
    position: 'absolute',
    right: Spacing.xl,
    top: Spacing.xxl * 3,
    gap: Spacing.md,
  },
  actionButton: {
    width: 48,
    height: 48,
    borderRadius: Radius.full,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  missionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  missionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  missionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: RoleColors.courier + '20',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.sm,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '600',
    color: RoleColors.courier,
  },
  missionRoute: {
    marginBottom: Spacing.lg,
  },
  routeStep: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  routeDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  routeText: {
    flex: 1,
    fontSize: 14,
    color: Colors.light.foreground,
    fontWeight: '500',
  },
  routeLine: {
    width: 2,
    height: 20,
    backgroundColor: Colors.light.border,
    marginLeft: 4,
    marginVertical: 4,
  },
  navigateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: RoleColors.courier,
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
  },
  navigateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

