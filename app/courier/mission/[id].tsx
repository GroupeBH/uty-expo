import { StyleSheet, ActivityIndicator } from 'react-native';

import { useLocalSearchParams } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { useMissionQuery, useMissionStatusMutation } from '@/state/services/api';

export default function CourierMission() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isLoading } = useMissionQuery(id ?? '');
  const [updateStatus, { isLoading: updating }] = useMissionStatusMutation();

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Mission {id}</ThemedText>
      <ThemedText>- Navigation (expo-location)</ThemedText>
      <ThemedText>- Tracking temps réel pour le client</ThemedText>
      <ThemedText>- Confirmation de livraison (code/bouton)</ThemedText>
      {isLoading && <ActivityIndicator />}
      {data && (
        <>
          <ThemedText>Status : {data.status}</ThemedText>
          <ThemedText>Commande : {data.orderId}</ThemedText>
          {data.address && <ThemedText>Adresse : {data.address}</ThemedText>}
        </>
      )}
      <Button
        title={updating ? 'Envoi...' : 'Confirmer livraison'}
        onPress={() => updateStatus({ id: id!, status: 'delivered' })}
        disabled={updating}
        variant="primary"
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
});

