import { IconSymbol } from '@/components/ui/icon-symbol';
import { Radius, RoleColors, Spacing } from '@/constants/theme';
import { persistAppState, setActiveRole } from '@/state/slices/appSlice';
import { useAppDispatch } from '@/state/store';
import { useRouter } from 'expo-router';
import { Image, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';

export default function WelcomeScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleRoleSelect = (roleId: string, route: string) => {
    // Mark welcome as seen
    dispatch(persistAppState({ hasSeenWelcome: true }));
    
    if (roleId === 'client') {
      // Client goes directly to home without login
      dispatch(setActiveRole('buyer'));
      router.replace('/(client-tabs)' as any);
    } else {
      // Vendor and Courier need to login
      dispatch(setActiveRole(roleId === 'vendor' ? 'seller' : 'courier'));
      router.push(route as any);
    }
  };

  const roles = [
    {
      id: 'client',
      title: 'Parcours Client',
      description: 'Inscription, recherche, achat, suivi',
      icon: 'bag.fill' as const,
      color: RoleColors.client,
      route: '/auth/login?role=client',
    },
    {
      id: 'vendor',
      title: 'Parcours Vendeur',
      description: 'Gestion stock, commandes, analytics',
      icon: 'storefront.fill' as const,
      color: RoleColors.vendor,
      route: '/auth/login?role=vendor',
    },
    {
      id: 'courier',
      title: 'Parcours Livreur',
      description: 'Missions, navigation, livraison',
      icon: 'shippingbox.fill' as const,
      color: RoleColors.courier,
      route: '/auth/login?role=courier',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Image
            source={require('@/assets/images/uty-transparent.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.subtitle}>Prototype Application Mobile</Text>
        <Text style={styles.instruction}>Sélectionnez un parcours utilisateur</Text>
      </View>

      {/* Role Cards */}
      <View style={styles.content}>
        {roles.map((role) => (
          <Pressable
            key={role.id}
            style={({ pressed }) => [
              styles.roleCard,
              pressed && styles.roleCardPressed,
            ]}
            onPress={() => handleRoleSelect(role.id, role.route)}
          >
            <View style={[styles.iconContainer, { backgroundColor: role.color + '15' }]}>
              <IconSymbol name={role.icon} size={28} color={role.color} />
            </View>
            <View style={styles.roleContent}>
              <Text style={styles.roleTitle}>{role.title}</Text>
              <Text style={styles.roleDescription}>{role.description}</Text>
            </View>
          </Pressable>
        ))}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Maquette interactive • Kinshasa, Décembre 2025
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    alignItems: 'center',
    paddingTop: Spacing.xxl * 2,
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  logoContainer: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  logo: {
    width: 120,
    height: 120,
  },
  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    fontWeight: '400',
    marginBottom: Spacing.xs,
  },
  instruction: {
    fontSize: 14,
    color: '#9CA3AF',
    fontWeight: '400',
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    gap: Spacing.md,
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  roleCardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  roleContent: {
    flex: 1,
  },
  roleTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  roleDescription: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xl,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});


