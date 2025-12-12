import { StyleSheet, FlatList, Pressable, ActivityIndicator } from 'react-native';
import { useState } from 'react';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useInventoryQuery, useUpdateStockMutation } from '@/state/services/api';

export default function SellerInventory() {
  const { data, isLoading, isFetching, refetch } = useInventoryQuery();
  const [updateStock, { isLoading: updating }] = useUpdateStockMutation();
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const handleUpdate = (productId: string) => {
    const value = Number(drafts[productId]) || 0;
    updateStock({ productId, stock: value }).then(() => refetch());
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Inventaire</ThemedText>
      <ThemedText>- Liste produits avec stock temps réel (WebSocket)</ThemedText>
      <ThemedText>- Actions : réserver, libérer, ajuster</ThemedText>

      {isLoading && <ActivityIndicator />}
      <FlatList
        data={data ?? []}
        refreshing={isFetching}
        onRefresh={refetch}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
            <ThemedText>Stock : {item.stock}</ThemedText>
            <Input
              placeholder="Nouveau stock"
              keyboardType="numeric"
              value={drafts[item.id] ?? ''}
              onChangeText={(t) => setDrafts((prev) => ({ ...prev, [item.id]: t }))}
            />
            <Button
              title={updating ? '...' : 'Mettre à jour'}
              onPress={() => handleUpdate(item.id)}
              disabled={updating}
              variant="secondary"
            />
          </Card>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  card: {
    gap: 8,
    marginBottom: 8,
  },
});

