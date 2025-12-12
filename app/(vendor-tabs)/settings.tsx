import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function VendorSettingsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = React.useState(true);
  const [autoAccept, setAutoAccept] = React.useState(false);

  const menuItems = [
    {
      id: 'profile',
      title: 'Profil vendeur',
      icon: 'person.circle.fill' as const,
      color: RoleColors.vendor,
      route: '/seller/profile',
    },
    {
      id: 'boutique',
      title: 'Ma boutique',
      icon: 'storefront.fill' as const,
      color: Colors.light.accentBlue,
      route: '/seller/boutique',
    },
    {
      id: 'inventory',
      title: 'Inventaire',
      icon: 'shippingbox.fill' as const,
      color: Colors.light.accentOrange,
      route: '/seller/inventory',
    },
    {
      id: 'analytics',
      title: 'Statistiques',
      icon: 'chart.bar.fill' as const,
      color: '#8B5CF6',
      route: '/seller/analytics',
    },
    {
      id: 'payments',
      title: 'Paiements',
      icon: 'creditcard.fill' as const,
      color: '#F59E0B',
      route: '/seller/payments',
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Paramètres</Text>
      </View>

      {/* Quick Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Paramètres rapides</Text>
        <View style={styles.card}>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <IconSymbol name="bell.fill" size={20} color={RoleColors.vendor} />
              <Text style={styles.settingText}>Notifications</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: Colors.light.border, true: RoleColors.vendor + '40' }}
              thumbColor={notifications ? RoleColors.vendor : Colors.light.muted}
            />
          </View>
          <View style={styles.separator} />
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <IconSymbol name="checkmark.circle.fill" size={20} color={RoleColors.vendor} />
              <Text style={styles.settingText}>Acceptation auto</Text>
            </View>
            <Switch
              value={autoAccept}
              onValueChange={setAutoAccept}
              trackColor={{ false: Colors.light.border, true: RoleColors.vendor + '40' }}
              thumbColor={autoAccept ? RoleColors.vendor : Colors.light.muted}
            />
          </View>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Gestion</Text>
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
        <Text style={styles.sectionTitle}>Compte</Text>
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

