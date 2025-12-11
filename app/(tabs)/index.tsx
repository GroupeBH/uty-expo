import { StyleSheet, View } from 'react-native';

import { Link } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const quickLinks = [
  { title: 'Catalogue', href: '/search' },
  { title: 'Panier', href: '/cart' },
  { title: 'Commandes', href: '/orders' },
  { title: 'Suivi livraison', href: '/orders?tracking=1' },
  { title: 'Annonces vendeur', href: '/seller' },
  { title: 'Missions livreur', href: '/courier' },
];

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Uty</ThemedText>
      <ThemedText type="subtitle">Marketplace multi-rôles</ThemedText>

      <ThemedText style={styles.sectionTitle} type="defaultSemiBold">
        Accès rapide
      </ThemedText>
      <View style={styles.linksGrid}>
        {quickLinks.map((item) => (
          <Link key={`${item.href}-${item.title}`} href={item.href} style={styles.card}>
            <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
          </Link>
        ))}
      </View>

      <ThemedText style={styles.sectionTitle} type="defaultSemiBold">
        Fonctionnalités clés
      </ThemedText>
      <ThemedText>- Recherche avec filtres, IA, catégories</ThemedText>
      <ThemedText>- Panier, calcul frais, paiement (à venir)</ThemedText>
      <ThemedText>- Tracking livraison en temps réel</ThemedText>
      <ThemedText>- Vendeur : publication (manuel / texte IA / audio IA)</ThemedText>
      <ThemedText>- Stock, enchères et commandes en temps réel</ThemedText>
      <ThemedText>- Livreur : missions, navigation, confirmation</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 12,
    padding: 16,
  },
  sectionTitle: {
    marginTop: 12,
  },
  linksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    padding: 12,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    minWidth: '45%',
  },
});
