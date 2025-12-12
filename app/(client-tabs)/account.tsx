import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/state/store';
import { selectUser, selectIsAuthenticated, selectIsSeller, selectIsCourier, logout } from '@/state/slices/authSlice';
import { setActiveRole, persistAppState } from '@/state/slices/appSlice';
import { deleteRefreshToken } from '@/state/services/auth-storage';

export default function AccountScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isSeller = useAppSelector(selectIsSeller);
  const isCourier = useAppSelector(selectIsCourier);

  const handleLogout = async () => {
    Alert.alert(
      'Deconnexion',
      'Etes-vous sur de vouloir vous deconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Deconnecter',
          style: 'destructive',
          onPress: async () => {
            await deleteRefreshToken();
            dispatch(logout());
            dispatch(setActiveRole(null));
          },
        },
      ]
    );
  };

  const handleLogin = () => {
    router.push('/auth/login?role=client');
  };

  const handleUpgradeToSeller = () => {
    if (!isAuthenticated) {
      Alert.alert(
        'Connexion requise',
        'Vous devez vous connecter pour devenir vendeur',
        [
          { text: 'Annuler', style: 'cancel' },
          { text: 'Se connecter', onPress: () => router.push('/auth/login?role=vendor') },
        ]
      );
      return;
    }
    router.push('/upgrade/vendor');
  };

  const handleUpgradeToCourier = () => {
    if (!isAuthenticated) {
      Alert.alert(
        'Connexion requise',
        'Vous devez vous connecter pour devenir livreur',
        [
          { text: 'Annuler', style: 'cancel' },
          { text: 'Se connecter', onPress: () => router.push('/auth/login?role=courier') },
        ]
      );
      return;
    }
    router.push('/upgrade/courier');
  };

  const handleSwitchToSeller = () => {
    dispatch(setActiveRole('seller'));
    dispatch(persistAppState({ activeRole: 'seller' }));
    router.replace('/(vendor-tabs)/dashboard' as any);
  };

  const handleSwitchToCourier = () => {
    dispatch(setActiveRole('courier'));
    dispatch(persistAppState({ activeRole: 'courier' }));
    router.replace('/(courier-tabs)/dashboard' as any);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mon compte</Text>
      </View>

      {/* Profile Section */}
      <View style={styles.profileSection}>
        {isAuthenticated && user ? (
          <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              {user.avatarUrl ? (
                <Image source={{ uri: user.avatarUrl }} style={styles.avatar} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <IconSymbol name="person.fill" size={32} color={Colors.light.muted} />
                </View>
              )}
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.userName}>
                {user.username || user.phone}
              </Text>
              <Text style={styles.userPhone}>{user.phone}</Text>
              <View style={styles.rolesBadges}>
                {user.roles.map((role) => (
                  <View
                    key={role}
                    style={[
                      styles.roleBadge,
                      {
                        backgroundColor:
                          role === 'seller'
                            ? RoleColors.vendor + '20'
                            : role === 'courier'
                            ? RoleColors.courier + '20'
                            : RoleColors.client + '20',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.roleBadgeText,
                        {
                          color:
                            role === 'seller'
                              ? RoleColors.vendor
                              : role === 'courier'
                              ? RoleColors.courier
                              : RoleColors.client,
                        },
                      ]}
                    >
                      {role === 'buyer' ? 'Client' : role === 'seller' ? 'Vendeur' : role === 'courier' ? 'Livreur' : role}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.guestCard}>
            <IconSymbol name="person.crop.circle.fill" size={48} color={Colors.light.muted} />
            <Text style={styles.guestTitle}>Mode invite</Text>
            <Text style={styles.guestSubtitle}>
              Connectez-vous pour acceder a toutes les fonctionnalites
            </Text>
            <Button
              variant="primary"
              onPress={handleLogin}
              style={styles.loginButton}
            >
              Se connecter
            </Button>
          </View>
        )}
      </View>

      {/* Role Upgrade Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Devenir partenaire UTY</Text>

        {/* Seller Card */}
        {isSeller ? (
          <TouchableOpacity style={styles.upgradeCard} onPress={handleSwitchToSeller}>
            <View style={[styles.upgradeIconContainer, { backgroundColor: RoleColors.vendor + '20' }]}>
              <IconSymbol name="storefront.fill" size={24} color={RoleColors.vendor} />
            </View>
            <View style={styles.upgradeInfo}>
              <Text style={styles.upgradeTitle}>Espace Vendeur</Text>
              <Text style={styles.upgradeSubtitle}>Acceder a votre dashboard vendeur</Text>
            </View>
            <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.upgradeCard} onPress={handleUpgradeToSeller}>
            <View style={[styles.upgradeIconContainer, { backgroundColor: RoleColors.vendor + '20' }]}>
              <IconSymbol name="storefront.fill" size={24} color={RoleColors.vendor} />
            </View>
            <View style={styles.upgradeInfo}>
              <Text style={styles.upgradeTitle}>Devenir Vendeur</Text>
              <Text style={styles.upgradeSubtitle}>Vendez vos produits sur UTY</Text>
            </View>
            <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
          </TouchableOpacity>
        )}

        {/* Courier Card */}
        {isCourier ? (
          <TouchableOpacity style={styles.upgradeCard} onPress={handleSwitchToCourier}>
            <View style={[styles.upgradeIconContainer, { backgroundColor: RoleColors.courier + '20' }]}>
              <IconSymbol name="shippingbox.fill" size={24} color={RoleColors.courier} />
            </View>
            <View style={styles.upgradeInfo}>
              <Text style={styles.upgradeTitle}>Espace Livreur</Text>
              <Text style={styles.upgradeSubtitle}>Acceder a votre dashboard livreur</Text>
            </View>
            <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.upgradeCard} onPress={handleUpgradeToCourier}>
            <View style={[styles.upgradeIconContainer, { backgroundColor: RoleColors.courier + '20' }]}>
              <IconSymbol name="shippingbox.fill" size={24} color={RoleColors.courier} />
            </View>
            <View style={styles.upgradeInfo}>
              <Text style={styles.upgradeTitle}>Devenir Livreur</Text>
              <Text style={styles.upgradeSubtitle}>Gagnez de l'argent en livrant</Text>
            </View>
            <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Settings Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Parametres</Text>

        <TouchableOpacity style={styles.settingRow}>
          <View style={styles.settingIcon}>
            <IconSymbol name="gearshape.fill" size={20} color={Colors.light.foreground} />
          </View>
          <Text style={styles.settingText}>Preferences</Text>
          <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <View style={styles.settingIcon}>
            <IconSymbol name="globe" size={20} color={Colors.light.foreground} />
          </View>
          <Text style={styles.settingText}>Langue</Text>
          <Text style={styles.settingValue}>Francais</Text>
          <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <View style={styles.settingIcon}>
            <IconSymbol name="bell.fill" size={20} color={Colors.light.foreground} />
          </View>
          <Text style={styles.settingText}>Notifications</Text>
          <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <View style={styles.settingIcon}>
            <IconSymbol name="lock.fill" size={20} color={Colors.light.foreground} />
          </View>
          <Text style={styles.settingText}>Securite</Text>
          <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <View style={styles.settingIcon}>
            <IconSymbol name="questionmark.circle.fill" size={20} color={Colors.light.foreground} />
          </View>
          <Text style={styles.settingText}>Aide et support</Text>
          <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      {isAuthenticated && (
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <IconSymbol name="rectangle.portrait.and.arrow.right" size={20} color={Colors.light.destructive} />
          <Text style={styles.logoutText}>Se deconnecter</Text>
        </TouchableOpacity>
      )}

      {/* App Version */}
      <Text style={styles.version}>UTY v1.0.0</Text>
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
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  profileSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    gap: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  avatarContainer: {
    width: 64,
    height: 64,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  avatarPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.light.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
    gap: 4,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  userPhone: {
    fontSize: 14,
    color: Colors.light.muted,
  },
  rolesBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginTop: 4,
  },
  roleBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.full,
  },
  roleBadgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  guestCard: {
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    gap: Spacing.sm,
  },
  guestTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  guestSubtitle: {
    fontSize: 14,
    color: Colors.light.muted,
    textAlign: 'center',
  },
  loginButton: {
    marginTop: Spacing.sm,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.light.foreground,
    marginBottom: Spacing.md,
  },
  upgradeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
  },
  upgradeIconContainer: {
    width: 48,
    height: 48,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  upgradeInfo: {
    flex: 1,
  },
  upgradeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  upgradeSubtitle: {
    fontSize: 13,
    color: Colors.light.muted,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
    gap: Spacing.md,
  },
  settingIcon: {
    width: 32,
    height: 32,
    borderRadius: Radius.sm,
    backgroundColor: Colors.light.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingText: {
    flex: 1,
    fontSize: 15,
    color: Colors.light.foreground,
  },
  settingValue: {
    fontSize: 14,
    color: Colors.light.muted,
    marginRight: Spacing.xs,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
    backgroundColor: Colors.light.destructive + '10',
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.light.destructive,
  },
  version: {
    fontSize: 12,
    color: Colors.light.muted,
    textAlign: 'center',
    marginTop: Spacing.xl,
    marginBottom: Spacing.lg,
  },
});
