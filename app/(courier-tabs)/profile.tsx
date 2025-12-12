import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function CourierProfileScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = React.useState(true);
  const [soundAlerts, setSoundAlerts] = React.useState(true);

  const menuItems = [
    {
      id: 'profile',
      title: 'Profil personnel',
      icon: 'person.circle.fill' as const,
      color: RoleColors.courier,
      route: '/courier/profile-edit',
    },
    {
      id: 'vehicle',
      title: 'Informations véhicule',
      icon: 'car.fill' as const,
      color: Colors.light.accentBlue,
      route: '/courier/vehicle',
    },
    {
      id: 'documents',
      title: 'Documents',
      icon: 'doc.text.fill' as const,
      color: '#F59E0B',
      route: '/courier/documents',
    },
    {
      id: 'history',
      title: 'Historique',
      icon: 'clock.arrow.circlepath' as const,
      color: '#8B5CF6',
      route: '/courier/history',
    },
    {
      id: 'stats',
      title: 'Mes statistiques',
      icon: 'chart.bar.fill' as const,
      color: RoleColors.vendor,
      route: '/courier/stats',
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Profil</Text>
      </View>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <IconSymbol name="person.fill" size={40} color={RoleColors.courier} />
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>Jean Kabongo</Text>
          <Text style={styles.profileEmail}>jean.kabongo@example.com</Text>
          <View style={styles.ratingRow}>
            <IconSymbol name="star.fill" size={16} color="#F59E0B" />
            <Text style={styles.ratingText}>4.8 (142 livraisons)</Text>
          </View>
        </View>
        <TouchableOpacity>
          <IconSymbol name="pencil.circle.fill" size={28} color={RoleColors.courier} />
        </TouchableOpacity>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsGrid}>
        <View style={styles.quickStat}>
          <Text style={styles.quickStatValue}>38</Text>
          <Text style={styles.quickStatLabel}>Cette semaine</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.quickStat}>
          <Text style={styles.quickStatValue}>285k FC</Text>
          <Text style={styles.quickStatLabel}>Gains</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.quickStat}>
          <Text style={styles.quickStatValue}>96%</Text>
          <Text style={styles.quickStatLabel}>Taux succès</Text>
        </View>
      </View>

      {/* Quick Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Paramètres rapides</Text>
        <View style={styles.card}>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <IconSymbol name="bell.fill" size={20} color={RoleColors.courier} />
              <Text style={styles.settingText}>Notifications</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: Colors.light.border, true: RoleColors.courier + '40' }}
              thumbColor={notifications ? RoleColors.courier : Colors.light.muted}
            />
          </View>
          <View style={styles.separator} />
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <IconSymbol name="speaker.wave.2.fill" size={20} color={RoleColors.courier} />
              <Text style={styles.settingText}>Alertes sonores</Text>
            </View>
            <Switch
              value={soundAlerts}
              onValueChange={setSoundAlerts}
              trackColor={{ false: Colors.light.border, true: RoleColors.courier + '40' }}
              thumbColor={soundAlerts ? RoleColors.courier : Colors.light.muted}
            />
          </View>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Compte</Text>
        <View style={styles.card}>
          {menuItems.map((item, index) => (
            <React.Fragment key={item.id}>
              {index > 0 && <View style={styles.separator} />}
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => router.push(item.route as any)}
              >
                <View style={[styles.menuIcon, { backgroundColor: item.color + '15' }]}>
                  <IconSymbol name={item.icon} size={20} color={item.color} />
                </View>
                <Text style={styles.menuText}>{item.title}</Text>
                <IconSymbol name="chevron.right" size={16} color={Colors.light.muted} />
              </TouchableOpacity>
            </React.Fragment>
          ))}
        </View>
      </View>

      {/* Account Actions */}
      <View style={styles.section}>
        <View style={styles.card}>
          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.menuIcon, { backgroundColor: '#DBEAFE' }]}>
              <IconSymbol name="questionmark.circle.fill" size={20} color={Colors.light.accentBlue} />
            </View>
            <Text style={styles.menuText}>Aide & Support</Text>
            <IconSymbol name="chevron.right" size={16} color={Colors.light.muted} />
          </TouchableOpacity>
          <View style={styles.separator} />
          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.menuIcon, { backgroundColor: '#FEE2E2' }]}>
              <IconSymbol name="arrow.right.square.fill" size={20} color="#EF4444" />
            </View>
            <Text style={[styles.menuText, { color: '#EF4444' }]}>Se déconnecter</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.version}>
        <Text style={styles.versionText}>Version 1.0.0</Text>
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
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: Radius.full,
    backgroundColor: RoleColors.courier + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.foreground,
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: 14,
    color: Colors.light.muted,
    marginBottom: Spacing.xs,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 13,
    color: Colors.light.muted,
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    backgroundColor: Colors.light.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  quickStat: {
    flex: 1,
    alignItems: 'center',
  },
  quickStatValue: {
    fontSize: 20,
    fontWeight: '700',
    color: RoleColors.courier,
    marginBottom: 4,
  },
  quickStatLabel: {
    fontSize: 12,
    color: Colors.light.muted,
    textAlign: 'center',
  },
  divider: {
    width: 1,
    backgroundColor: Colors.light.border,
    marginHorizontal: Spacing.md,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.light.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.md,
  },
  card: {
    backgroundColor: Colors.light.card,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  settingText: {
    fontSize: 16,
    color: Colors.light.foreground,
    fontWeight: '500',
  },
  separator: {
    height: 1,
    backgroundColor: Colors.light.border,
    marginLeft: Spacing.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: Colors.light.foreground,
    fontWeight: '500',
  },
  version: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  versionText: {
    fontSize: 13,
    color: Colors.light.muted,
  },
});

