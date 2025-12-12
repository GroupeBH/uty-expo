import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useCreateListingMutation } from '@/state/services/listings.api';
import { useGetCategoriesQuery } from '@/state/services/categories.api';
import type { ListingType } from '@/state/services/types';

export default function ManualListingScreen() {
  const router = useRouter();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [type, setType] = useState<ListingType>('product');

  const { data: categories } = useGetCategoriesQuery();
  const [createListing, { isLoading }] = useCreateListingMutation();

  const handleCreate = async () => {
    if (!title.trim() || !description.trim() || !price.trim() || !categoryId) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      Alert.alert('Erreur', 'Veuillez entrer un prix valide');
      return;
    }

    try {
      const listing = await createListing({
        title: title.trim(),
        description: description.trim(),
        price: priceNum,
        stock: stock ? parseInt(stock, 10) : 0,
        categoryId,
        type,
      }).unwrap();

      Alert.alert(
        'Annonce créée !',
        'Votre annonce a été créée en mode brouillon. Souhaitez-vous la publier maintenant ?',
        [
          { text: 'Plus tard', style: 'cancel', onPress: () => router.back() },
          { text: 'Publier', onPress: () => router.push(`/seller/listing/${(listing as any)._id}/publish`) },
        ]
      );
    } catch (error: any) {
      const message = error?.data?.message || error?.message || 'Erreur lors de la création';
      Alert.alert('Erreur', message);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <IconSymbol name="chevron.left" size={24} color={Colors.light.foreground} />
        </TouchableOpacity>
        <Text style={styles.title}>Créer une annonce</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Type Selector */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Type d'annonce</Text>
        <View style={styles.typeSelector}>
          <TouchableOpacity
            style={[styles.typeOption, type === 'product' && styles.typeOptionActive]}
            onPress={() => setType('product')}
          >
            <IconSymbol 
              name="shippingbox.fill" 
              size={24} 
              color={type === 'product' ? '#FFFFFF' : RoleColors.vendor} 
            />
            <Text style={[styles.typeText, type === 'product' && styles.typeTextActive]}>
              Produit
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.typeOption, type === 'service' && styles.typeOptionActive]}
            onPress={() => setType('service')}
          >
            <IconSymbol 
              name="sparkles" 
              size={24} 
              color={type === 'service' ? '#FFFFFF' : RoleColors.vendor} 
            />
            <Text style={[styles.typeText, type === 'service' && styles.typeTextActive]}>
              Service
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Titre *</Text>
          <Input
            placeholder="Ex: iPhone 15 Pro Max 256Go"
            value={title}
            onChangeText={setTitle}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description *</Text>
          <Input
            placeholder="Décrivez votre produit/service en détail..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            containerStyle={styles.textArea}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Catégorie *</Text>
          <View style={styles.categoriesGrid}>
            {categories?.slice(0, 6).map((cat) => (
              <TouchableOpacity
                key={cat._id}
                style={[
                  styles.categoryChip,
                  categoryId === cat._id && styles.categoryChipActive,
                ]}
                onPress={() => setCategoryId(cat._id)}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    categoryId === cat._id && styles.categoryChipTextActive,
                  ]}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {!categories?.length && (
            <Text style={styles.noCategoriesText}>Chargement des catégories...</Text>
          )}
        </View>

        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.label}>Prix (FC) *</Text>
            <Input
              placeholder="0"
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
            />
          </View>

          {type === 'product' && (
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Stock</Text>
              <Input
                placeholder="0"
                value={stock}
                onChangeText={setStock}
                keyboardType="numeric"
              />
            </View>
          )}
        </View>

        {/* Media Upload Placeholder */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Photos</Text>
          <TouchableOpacity style={styles.uploadArea}>
            <IconSymbol name="photo" size={32} color={Colors.light.muted} />
            <Text style={styles.uploadText}>Ajouter des photos</Text>
            <Text style={styles.uploadHint}>JPG, PNG • Max 5 photos • 2Mo chacune</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <Button
          variant="outline"
          size="lg"
          onPress={() => router.back()}
          style={styles.actionButton}
        >
          Annuler
        </Button>
        <Button
          variant="primary"
          size="lg"
          onPress={handleCreate}
          loading={isLoading}
          style={[styles.actionButton, { backgroundColor: RoleColors.vendor }]}
        >
          Créer l'annonce
        </Button>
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
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    backgroundColor: Colors.light.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.foreground,
    marginBottom: Spacing.sm,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  typeOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
    backgroundColor: Colors.light.secondary,
    borderWidth: 2,
    borderColor: Colors.light.border,
  },
  typeOptionActive: {
    backgroundColor: RoleColors.vendor,
    borderColor: RoleColors.vendor,
  },
  typeText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  typeTextActive: {
    color: '#FFFFFF',
  },
  form: {
    gap: Spacing.md,
  },
  inputGroup: {
    gap: Spacing.xs,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  textArea: {
    minHeight: 100,
    alignItems: 'flex-start',
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  categoryChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    backgroundColor: Colors.light.secondary,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  categoryChipActive: {
    backgroundColor: RoleColors.vendor,
    borderColor: RoleColors.vendor,
  },
  categoryChipText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.light.foreground,
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
  },
  noCategoriesText: {
    fontSize: 14,
    color: Colors.light.muted,
    fontStyle: 'italic',
  },
  uploadArea: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xl,
    borderRadius: Radius.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Colors.light.border,
    backgroundColor: Colors.light.secondary,
  },
  uploadText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.foreground,
    marginTop: Spacing.sm,
  },
  uploadHint: {
    fontSize: 12,
    color: Colors.light.muted,
    marginTop: Spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.xl,
  },
  actionButton: {
    flex: 1,
  },
});
