import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors, Radius, RoleColors, Spacing } from '@/constants/theme';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function RoleSelectScreen() {
  const router = useRouter();

  const roles = [
    {
      id: 'client',
      title: 'Client',
      description: 'Achetez des produits et suivez vos commandes',
      icon: 'bag.fill' as const,
      color: RoleColors.client,
      route: '/auth/login?role=client',
    },
    {
      id: 'vendor',
      title: 'Vendeur',
      description: 'Gérez votre boutique et vos produits',
      icon: 'storefront.fill' as const,
      color: RoleColors.vendor,
      route: '/auth/login?role=vendor',
    },
    {
      id: 'courier',
      title: 'Livreur',
      description: 'Effectuez des livraisons et gagnez de l\'argent',
      icon: 'shippingbox.fill' as const,
      color: RoleColors.courier,
      route: '/auth/login?role=courier',
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Choisissez votre rôle</Text>
        <Text style={styles.subtitle}>
          Sélectionnez comment vous souhaitez utiliser UTY
        </Text>
      </View>

      <View style={styles.rolesContainer}>
        {roles.map((role) => (
          <TouchableOpacity
            key={role.id}
            style={[styles.roleCard, { borderColor: role.color }]}
            onPress={() => router.push(role.route as any)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconContainer, { backgroundColor: role.color + '20' }]}>
              <IconSymbol name={role.icon} size={40} color={role.color} />
            </View>
            <View style={styles.roleContent}>
              <Text style={styles.roleTitle}>{role.title}</Text>
              <Text style={styles.roleDescription}>{role.description}</Text>
            </View>
            <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Vous pourrez changer de rôle à tout moment dans les paramètres
        </Text>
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
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xxl,
  },
  header: {
    marginBottom: Spacing.xxl,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.light.foreground,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.muted,
    lineHeight: 24,
  },
  rolesContainer: {
    gap: Spacing.lg,
    marginBottom: Spacing.xxl,
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderWidth: 2,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  roleContent: {
    flex: 1,
    gap: Spacing.xs,
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  roleDescription: {
    fontSize: 14,
    color: Colors.light.muted,
    lineHeight: 20,
  },
  footer: {
    marginTop: Spacing.xl,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 14,
    color: Colors.light.muted,
    lineHeight: 20,
  },
});


