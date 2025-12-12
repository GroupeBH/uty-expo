import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function VendorAddScreen() {
  const router = useRouter();

  const methods = [
    {
      id: 'manual',
      title: 'Formulaire Manuel',
      description: 'Remplissez les détails produit manuellement',
      icon: 'doc.text.fill' as const,
      color: RoleColors.vendor,
      route: '/seller/create/manual',
    },
    {
      id: 'text-ai',
      title: 'Description Texte IA',
      description: 'Décrivez votre produit, l\'IA fait le reste',
      icon: 'text.bubble.fill' as const,
      color: Colors.light.accentBlue,
      route: '/seller/create/text-ai',
    },
    {
      id: 'audio-ai',
      title: 'Description Audio IA',
      description: 'Parlez de votre produit, l\'IA transcrit',
      icon: 'mic.circle.fill' as const,
      color: Colors.light.accentOrange,
      route: '/seller/create/audio-ai',
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <IconSymbol name="xmark.circle.fill" size={28} color={Colors.light.muted} />
        </TouchableOpacity>
      </View>

      <View style={styles.titleContainer}>
        <Text style={styles.title}>Ajouter un produit</Text>
        <Text style={styles.subtitle}>
          Choisissez comment vous souhaitez créer votre annonce
        </Text>
      </View>

      {/* Methods */}
      <View style={styles.methods}>
        {methods.map((method) => (
          <TouchableOpacity
            key={method.id}
            style={styles.methodCard}
            onPress={() => router.push(method.route as any)}
          >
            <View style={[styles.methodIcon, { backgroundColor: method.color + '15' }]}>
              <IconSymbol name={method.icon} size={32} color={method.color} />
            </View>
            <View style={styles.methodContent}>
              <Text style={styles.methodTitle}>{method.title}</Text>
              <Text style={styles.methodDescription}>{method.description}</Text>
            </View>
            <IconSymbol name="chevron.right" size={20} color={Colors.light.muted} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Tips */}
      <View style={styles.tipsCard}>
        <IconSymbol name="lightbulb.fill" size={24} color="#F59E0B" />
        <View style={styles.tipsContent}>
          <Text style={styles.tipsTitle}>Conseils pour vendre mieux</Text>
          <Text style={styles.tipsText}>
            • Utilisez des photos de qualité{'\n'}
            • Décrivez précisément votre produit{'\n'}
            • Fixez un prix compétitif{'\n'}
            • Mettez à jour votre stock régulièrement
          </Text>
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
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  titleContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.light.foreground,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.muted,
    lineHeight: 24,
  },
  methods: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.light.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  methodIcon: {
    width: 64,
    height: 64,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  methodContent: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.light.foreground,
    marginBottom: 4,
  },
  methodDescription: {
    fontSize: 14,
    color: Colors.light.muted,
    lineHeight: 20,
  },
  tipsCard: {
    flexDirection: 'row',
    backgroundColor: '#FEF3C7',
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  tipsContent: {
    flex: 1,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#92400E',
    marginBottom: Spacing.sm,
  },
  tipsText: {
    fontSize: 14,
    color: '#92400E',
    lineHeight: 22,
  },
});

