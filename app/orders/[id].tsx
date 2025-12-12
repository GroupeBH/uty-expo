import { StyleSheet, ActivityIndicator } from 'react-native';

import { useLocalSearchParams } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Card } from '@/components/ui/card';
import { useOrderQuery, useDeliveryTrackingQuery } from '@/state/services/api';

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isLoading } = useOrderQuery(id ?? '');
  const { data: tracking } = useDeliveryTrackingQuery(id ?? '', { skip: !id });

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Commande {id}</ThemedText>
      {isLoading && <ActivityIndicator />}
      {data && (
        <Card>
          <ThemedText>Status : {data.status}</ThemedText>
          <ThemedText>Total : {data.total} €</ThemedText>
          <ThemedText type="defaultSemiBold">Lignes :</ThemedText>
          {data.lines.map((line) => (
            <ThemedText key={line.id}>
              {line.product?.title ?? line.productId} x{line.quantity} — {line.price} €
            </ThemedText>
          ))}
        </Card>
      )}
      {tracking && (
        <Card style={styles.tracking}>
          <ThemedText>Tracking : {tracking.status}</ThemedText>
          <ThemedText>
            Position livreur : {tracking.lat}, {tracking.lng}
          </ThemedText>
        </Card>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  tracking: { gap: 6 },
});

