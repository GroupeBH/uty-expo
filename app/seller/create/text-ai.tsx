import { StyleSheet } from 'react-native';
import { useState } from 'react';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCreateListingTextAIMutation } from '@/state/services/api';

export default function SellerCreateTextAI() {
  const [prompt, setPrompt] = useState('');
  const [generate, { isLoading, data }] = useCreateListingTextAIMutation();

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Création annonce - Texte IA</ThemedText>
      <ThemedText>- Champ texte libre</ThemedText>
      <ThemedText>- Envoi API IA : titre, description, catégorisation</ThemedText>
      <ThemedText>- Pré-remplissage du formulaire</ThemedText>

      <Input
        placeholder="Décris ton produit..."
        value={prompt}
        onChangeText={setPrompt}
        multiline
        numberOfLines={4}
        style={styles.multiline}
      />

      <Button
        title="Générer avec IA"
        onPress={() => generate({ prompt })}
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
  multiline: { minHeight: 100 },
  result: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    padding: 12,
    gap: 4,
  },
});

