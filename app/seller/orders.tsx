import { StyleSheet, FlatList, ActivityIndicator } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Card } from '@/components/ui/card';
import { useSellerOrdersQuery } from '@/state/services/api';

export default function SellerOrders() {
  const { data, isLoading, isFetching, refetch } = useSellerOrdersQuery();

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Commandes vendeur</ThemedText>
      <ThemedText>- Valider, refuser, préparer</ThemedText>
      <ThemedText>- Notifications push nouvelles commandes</ThemedText>

      {isLoading && <ActivityIndicator />}
      <FlatList
        data={data ?? []}
        refreshing={isFetching}
        onRefresh={refetch}
        keyExtractor={(o) => o.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <ThemedText type="defaultSemiBold">{item.id}</ThemedText>
            <ThemedText>Status : {item.status}</ThemedText>
            <ThemedText>Total : {item.total} €</ThemedText>
          </Card>
        )}
        ListEmptyComponent={!isLoading ? <ThemedText>Aucune commande</ThemedText> : null}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  card: {
    gap: 6,
    marginBottom: 8,
  },
});

