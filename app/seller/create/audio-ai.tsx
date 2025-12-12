import { StyleSheet } from 'react-native';
import { useState } from 'react';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCreateListingAudioAIMutation } from '@/state/services/api';

export default function SellerCreateAudioAI() {
  const [audioUrl, setAudioUrl] = useState('');
  const [generate, { isLoading, data }] = useCreateListingAudioAIMutation();

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Création annonce - Audio IA</ThemedText>
      <ThemedText>- Enregistrement audio</ThemedText>
      <ThemedText>- Transcription + analyse IA</ThemedText>
      <ThemedText>- Pré-remplissage du formulaire</ThemedText>

      <Input
        placeholder="URL audio ou identifiant d'upload"
        value={audioUrl}
        onChangeText={setAudioUrl}
      />

      <Button
        title="Analyser l'audio"
        onPress={() => generate({ audioUrl })}
        disabled={isLoading}
        loading={isLoading}
        variant="primary"
      />

      {data && (
        <ThemedView style={styles.result}>
          <ThemedText type="defaultSemiBold">Pré-remplissage proposé</ThemedText>
          {data.title && <ThemedText>Titre : {data.title}</ThemedText>}
          {data.description && <ThemedText>Desc : {data.description}</ThemedText>}
          {data.category && <ThemedText>Catégorie : {data.category}</ThemedText>}
          {data.price !== undefined && <ThemedText>Prix suggéré : {data.price} €</ThemedText>}
        </ThemedView>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  result: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    padding: 12,
    gap: 4,
  },
});

