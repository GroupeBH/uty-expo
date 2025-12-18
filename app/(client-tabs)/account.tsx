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
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/state/store';
import { selectUser, selectIsAuthenticated, selectIsSeller, selectIsCourier, logout } from '@/state/slices/authSlice';
import { setActiveRole, persistAppState } from '@/state/slices/appSlice';
import { deleteRefreshToken } from '@/state/services/auth-storage';
import { Shadows } from '@/constants/shadows';

const PRIMARY_COLOR = RoleColors.client;
const PRIMARY_LIGHT = '#60A5FA';

export default function AccountScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isSeller = useAppSelector(selectIsSeller);
  const isCourier = useAppSelector(selectIsCourier);

  const handleLogout = async () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Déconnecter',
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
      <LinearGradient 
        colors={[PRIMARY_COLOR, PRIMARY_LIGHT]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Mon compte</Text>
      </LinearGradient>

      {/* Profile Section */}
      <View style={styles.profileSection}>
        {isAuthenticated && user ? (
          <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              {user.avatarUrl ? (
                <Image source={{ uri: user.avatarUrl }} style={styles.avatar} />
              ) : (
                <View style={[styles.avatarPlaceholder, { backgroundColor: PRIMARY_COLOR + '15' }]}>
                  <IconSymbol name="person.fill" size={32} color={PRIMARY_COLOR} />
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
                            ? RoleColors.vendor + '15'
                            : role === 'courier'
                            ? RoleColors.courier + '15'
                            : PRIMARY_COLOR + '15',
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
                              : PRIMARY_COLOR,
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
            <IconSymbol name="person.crop.circle.fill" size={48} color={PRIMARY_COLOR} />
            <Text style={styles.guestTitle}>Mode invité</Text>
            <Text style={styles.guestSubtitle}>
              Connectez-vous pour accéder à toutes les fonctionnalités
            </Text>
            <TouchableOpacity 
              style={[styles.loginButton, { backgroundColor: PRIMARY_COLOR, ...Shadows.primary }]}
              onPress={handleLogin}
            >
              <Text style={styles.loginButtonText}>Se connecter</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Role Upgrade Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Devenir partenaire UTY</Text>

        {/* Seller Card */}
        {isSeller ? (
          <TouchableOpacity style={styles.upgradeCard} onPress={handleSwitchToSeller}>
            <View style={[styles.upgradeIconContainer, { backgroundColor: RoleColors.vendor + '15' }]}>
              <IconSymbol name="storefront.fill" size={24} color={RoleColors.vendor} />
            </View>
            <View style={styles.upgradeInfo}>
              <Text style={styles.upgradeTitle}>Espace Vendeur</Text>
              <Text style={styles.upgradeSubtitle}>Accéder à votre dashboard vendeur</Text>
            </View>
            <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.upgradeCard} onPress={handleUpgradeToSeller}>
            <View style={[styles.upgradeIconContainer, { backgroundColor: RoleColors.vendor + '15' }]}>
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
            <View style={[styles.upgradeIconContainer, { backgroundColor: RoleColors.courier + '15' }]}>
              <IconSymbol name="shippingbox.fill" size={24} color={RoleColors.courier} />
            </View>
            <View style={styles.upgradeInfo}>
              <Text style={styles.upgradeTitle}>Espace Livreur</Text>
              <Text style={styles.upgradeSubtitle}>Accéder à votre dashboard livreur</Text>
            </View>
            <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.upgradeCard} onPress={handleUpgradeToCourier}>
            <View style={[styles.upgradeIconContainer, { backgroundColor: RoleColors.courier + '15' }]}>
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
        <Text style={styles.sectionTitle}>Paramètres</Text>

        <TouchableOpacity style={styles.settingRow}>
          <View style={[styles.settingIcon, { backgroundColor: PRIMARY_COLOR + '15' }]}>
            <IconSymbol name="gearshape.fill" size={20} color={PRIMARY_COLOR} />
          </View>
          <Text style={styles.settingText}>Préférences</Text>
          <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <View style={[styles.settingIcon, { backgroundColor: PRIMARY_COLOR + '15' }]}>
            <IconSymbol name="globe" size={20} color={PRIMARY_COLOR} />
          </View>
          <Text style={styles.settingText}>Langue</Text>
          <Text style={styles.settingValue}>Français</Text>
          <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <View style={[styles.settingIcon, { backgroundColor: PRIMARY_COLOR + '15' }]}>
            <IconSymbol name="bell.fill" size={20} color={PRIMARY_COLOR} />
          </View>
          <Text style={styles.settingText}>Notifications</Text>
          <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <View style={[styles.settingIcon, { backgroundColor: PRIMARY_COLOR + '15' }]}>
            <IconSymbol name="lock.fill" size={20} color={PRIMARY_COLOR} />
          </View>
          <Text style={styles.settingText}>Sécurité</Text>
          <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <View style={[styles.settingIcon, { backgroundColor: PRIMARY_COLOR + '15' }]}>
            <IconSymbol name="questionmark.circle.fill" size={20} color={PRIMARY_COLOR} />
          </View>
          <Text style={styles.settingText}>Aide et support</Text>
          <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      {isAuthenticated && (
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <IconSymbol name="rectangle.portrait.and.arrow.right" size={20} color={Colors.light.destructive} />
          <Text style={styles.logoutText}>Se déconnecter</Text>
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
    backgroundColor: '#F9FAFB',
  },
  content: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xxl + 24,
    paddingBottom: Spacing.lg,
    borderBottomLeftRadius: Radius.xxl,
    borderBottomRightRadius: Radius.xxl,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  profileSection: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
    ...Shadows.sm,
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
    gap: 4,
  },
  userName: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.light.foreground,
    letterSpacing: -0.3,
  },
  userPhone: {
    fontSize: 14,
    color: Colors.light.muted,
    fontWeight: '500',
  },
  rolesBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginTop: 4,
  },
  roleBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  roleBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  guestCard: {
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  guestTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.light.foreground,
    letterSpacing: -0.3,
  },
  guestSubtitle: {
    fontSize: 14,
    color: Colors.light.muted,
    textAlign: 'center',
    fontWeight: '500',
  },
  loginButton: {
    marginTop: Spacing.sm,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: Radius.lg,
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.light.foreground,
    marginBottom: Spacing.md,
    letterSpacing: -0.3,
  },
  upgradeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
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
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  upgradeSubtitle: {
    fontSize: 13,
    color: Colors.light.muted,
    fontWeight: '500',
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
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingText: {
    flex: 1,
    fontSize: 15,
    color: Colors.light.foreground,
    fontWeight: '600',
  },
  settingValue: {
    fontSize: 14,
    color: Colors.light.muted,
    marginRight: Spacing.xs,
    fontWeight: '500',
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
    borderWidth: 1,
    borderColor: Colors.light.destructive + '20',
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.light.destructive,
  },
  version: {
    fontSize: 12,
    color: Colors.light.muted,
    textAlign: 'center',
    marginTop: Spacing.xl,
    marginBottom: Spacing.lg,
    fontWeight: '500',
  },
});
