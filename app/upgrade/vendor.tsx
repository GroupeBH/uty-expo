import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Animated,
  Dimensions,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { Button } from '@/components/ui/button';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useUpgradeToSellerMutation } from '@/state/services/user.api';
import { useGetCategoriesQuery } from '@/state/services/categories.api';
import { setActiveRole } from '@/state/slices/appSlice';
import { useAppDispatch } from '@/state/store';

const { width } = Dimensions.get('window');
const TOTAL_STEPS = 4;

const DELIVERY_MODES = [
  { id: 'moto', name: 'Moto', icon: 'car.fill' },
  { id: 'velo', name: 'Velo', icon: 'figure.walk' },
  { id: 'voiture', name: 'Voiture', icon: 'car.fill' },
  { id: 'a_pied', name: 'A pied', icon: 'figure.walk' },
];

export default function UpgradeVendorScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const progressAnim = useRef(new Animated.Value(0)).current;

  const [currentStep, setCurrentStep] = useState(1);
  const [documentPhoto, setDocumentPhoto] = useState<string | null>(null);
  const [selfiePhoto, setSelfiePhoto] = useState<string | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [cameraMode, setCameraMode] = useState<'document' | 'selfie' | null>(null);
  const [cameraFacing, setCameraFacing] = useState<CameraType>('back');

  // Pickup address
  const [pickupAddress, setPickupAddress] = useState({
    label: '',
    street: '',
    city: 'Kinshasa',
    country: 'RDC',
    latitude: -4.4419,
    longitude: 15.2663,
  });

  const { data: categories = [] } = useGetCategoriesQuery({});
  const [upgradeToSeller, { isLoading }] = useUpgradeToSellerMutation();

  // Animate progress bar
  React.useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: currentStep / TOTAL_STEPS,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [currentStep]);

  const goToStep = (step: number) => {
    if (step >= 1 && step <= TOTAL_STEPS) {
      setCurrentStep(step);
    }
  };

  const handleTakePhoto = async () => {
    if (!cameraRef.current) return;

    try {
      const photo = await cameraRef.current.takePictureAsync({
        base64: true,
        quality: 0.7,
      });

      if (photo?.base64) {
        if (cameraMode === 'document') {
          setDocumentPhoto(`data:image/jpeg;base64,${photo.base64}`);
        } else if (cameraMode === 'selfie') {
          setSelfiePhoto(`data:image/jpeg;base64,${photo.base64}`);
        }
        setCameraMode(null);
      }
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de prendre la photo');
    }
  };

  const openCamera = async (mode: 'document' | 'selfie') => {
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        Alert.alert('Permission requise', 'Veuillez autoriser l\'acces a la camera');
        return;
      }
    }
    setCameraMode(mode);
    setCameraFacing(mode === 'selfie' ? 'front' : 'back');
  };

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return !!documentPhoto;
      case 2:
        return !!selfiePhoto;
      case 3:
        return pickupAddress.city.length > 0;
      case 4:
        return selectedCategories.length >= 1;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      goToStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    if (!documentPhoto || !selfiePhoto) {
      Alert.alert('Erreur', 'Veuillez completer toutes les etapes');
      return;
    }

    try {
      await upgradeToSeller({
        documentBase64: documentPhoto,
        selfieBase64: selfiePhoto,
        pickupAddress: {
          label: pickupAddress.label || 'Point de retrait',
          street: pickupAddress.street,
          city: pickupAddress.city,
          country: pickupAddress.country,
          latitude: pickupAddress.latitude,
          longitude: pickupAddress.longitude,
        },
        categories: selectedCategories,
      }).unwrap();

      dispatch(setActiveRole('seller'));
      Alert.alert(
        'Felicitations!',
        'Votre demande a ete soumise. Vous recevrez une notification une fois votre compte vendeur active.',
        [{ text: 'OK', onPress: () => router.replace('/(vendor-tabs)/dashboard' as any) }]
      );
    } catch (error: any) {
      Alert.alert('Erreur', error?.data?.message || 'Une erreur est survenue');
    }
  };

  // Camera view
  if (cameraMode) {
    return (
      <View style={styles.cameraContainer}>
        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing={cameraFacing}
        >
          <View style={styles.cameraOverlay}>
            <TouchableOpacity
              style={styles.cameraCloseButton}
              onPress={() => setCameraMode(null)}
            >
              <IconSymbol name="xmark" size={24} color="#FFFFFF" />
            </TouchableOpacity>

            <View style={styles.cameraGuide}>
              {cameraMode === 'document' ? (
                <View style={styles.documentFrame}>
                  <Text style={styles.cameraInstructions}>
                    Placez votre piece d'identite dans le cadre
                  </Text>
                </View>
              ) : (
                <View style={styles.selfieFrame}>
                  <Text style={styles.cameraInstructions}>
                    Centrez votre visage dans le cercle
                  </Text>
                </View>
              )}
            </View>

            <TouchableOpacity style={styles.captureButton} onPress={handleTakePhoto}>
              <View style={styles.captureButtonInner} />
            </TouchableOpacity>
          </View>
        </CameraView>
      </View>
    );
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <View style={styles.stepContent}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepIconCircle, { backgroundColor: RoleColors.vendor + '20' }]}>
                <IconSymbol name="creditcard.fill" size={32} color={RoleColors.vendor} />
              </View>
              <Text style={styles.stepTitle}>Piece d'identite</Text>
              <Text style={styles.stepSubtitle}>
                Scannez votre carte d'identite ou passeport
              </Text>
            </View>

            <TouchableOpacity
              style={styles.photoCard}
              onPress={() => openCamera('document')}
            >
              {documentPhoto ? (
                <Image source={{ uri: documentPhoto }} style={styles.photoPreview} />
              ) : (
                <View style={styles.photoPlaceholder}>
                  <IconSymbol name="camera.fill" size={48} color={Colors.light.muted} />
                  <Text style={styles.photoPlaceholderText}>
                    Appuyez pour scanner
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            <View style={styles.tipCard}>
              <IconSymbol name="lightbulb.fill" size={20} color={RoleColors.vendor} />
              <Text style={styles.tipText}>
                Assurez-vous que le document est bien eclaire et lisible
              </Text>
            </View>
          </View>
        );

      case 2:
        return (
          <View style={styles.stepContent}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepIconCircle, { backgroundColor: RoleColors.vendor + '20' }]}>
                <IconSymbol name="person.fill" size={32} color={RoleColors.vendor} />
              </View>
              <Text style={styles.stepTitle}>Verification faciale</Text>
              <Text style={styles.stepSubtitle}>
                Prenez un selfie pour verifier votre identite
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.photoCard, styles.selfieCard]}
              onPress={() => openCamera('selfie')}
            >
              {selfiePhoto ? (
                <Image source={{ uri: selfiePhoto }} style={styles.selfiePreview} />
              ) : (
                <View style={styles.photoPlaceholder}>
                  <IconSymbol name="person.crop.circle.fill" size={64} color={Colors.light.muted} />
                  <Text style={styles.photoPlaceholderText}>
                    Appuyez pour prendre un selfie
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        );

      case 3:
        return (
          <View style={styles.stepContent}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepIconCircle, { backgroundColor: RoleColors.vendor + '20' }]}>
                <IconSymbol name="location.fill" size={32} color={RoleColors.vendor} />
              </View>
              <Text style={styles.stepTitle}>Point de recuperation</Text>
              <Text style={styles.stepSubtitle}>
                Ou les clients pourront recuperer leurs commandes
              </Text>
            </View>

            <View style={styles.mapPlaceholder}>
              <IconSymbol name="map.fill" size={64} color={Colors.light.muted} />
              <Text style={styles.mapPlaceholderText}>
                Carte interactive
              </Text>
              <Text style={styles.mapPlaceholderSubtext}>
                {pickupAddress.city}, {pickupAddress.country}
              </Text>
            </View>

            <View style={styles.addressInfo}>
              <View style={styles.addressRow}>
                <IconSymbol name="location.fill" size={20} color={RoleColors.vendor} />
                <Text style={styles.addressText}>
                  {pickupAddress.city}, {pickupAddress.country}
                </Text>
              </View>
              <Text style={styles.addressHint}>
                Vous pourrez modifier cette adresse plus tard
              </Text>
            </View>
          </View>
        );

      case 4:
        return (
          <View style={styles.stepContent}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepIconCircle, { backgroundColor: RoleColors.vendor + '20' }]}>
                <IconSymbol name="square.grid.2x2.fill" size={32} color={RoleColors.vendor} />
              </View>
              <Text style={styles.stepTitle}>Categories de produits</Text>
              <Text style={styles.stepSubtitle}>
                Selectionnez les categories que vous allez vendre
              </Text>
            </View>

            <View style={styles.categoriesGrid}>
              {categories.slice(0, 8).map((category) => {
                const isSelected = selectedCategories.includes(category._id);
                return (
                  <TouchableOpacity
                    key={category._id}
                    style={[
                      styles.categoryCard,
                      isSelected && {
                        backgroundColor: RoleColors.vendor + '20',
                        borderColor: RoleColors.vendor,
                      },
                    ]}
                    onPress={() => toggleCategory(category._id)}
                  >
                    <Text style={styles.categoryName}>{category.name}</Text>
                    {isSelected && (
                      <IconSymbol name="checkmark" size={16} color={RoleColors.vendor} />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.selectedCount}>
              {selectedCategories.length} categorie(s) selectionnee(s)
            </Text>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                width: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
                backgroundColor: RoleColors.vendor,
              },
            ]}
          />
        </View>
        <Text style={styles.progressText}>
          Etape {currentStep} sur {TOTAL_STEPS}
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {renderStepContent()}
      </ScrollView>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        {currentStep > 1 && (
          <Button
            variant="outline"
            onPress={() => goToStep(currentStep - 1)}
            style={styles.backButton}
          >
            Retour
          </Button>
        )}
        <Button
          variant="primary"
          onPress={handleNext}
          disabled={!canProceed()}
          loading={isLoading}
          style={[
            styles.nextButton,
            { backgroundColor: canProceed() ? RoleColors.vendor : Colors.light.muted },
            currentStep === 1 && { flex: 1 },
          ]}
        >
          {currentStep === TOTAL_STEPS ? 'Soumettre' : 'Continuer'}
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  progressContainer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.light.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: Colors.light.muted,
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100,
  },
  stepContent: {
    paddingTop: Spacing.lg,
  },
  stepHeader: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  stepIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.light.foreground,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  stepSubtitle: {
    fontSize: 15,
    color: Colors.light.muted,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: Spacing.lg,
  },
  photoCard: {
    width: '100%',
    aspectRatio: 1.6,
    backgroundColor: Colors.light.card,
    borderRadius: Radius.xl,
    borderWidth: 2,
    borderColor: Colors.light.border,
    borderStyle: 'dashed',
    overflow: 'hidden',
    marginBottom: Spacing.lg,
  },
  selfieCard: {
    aspectRatio: 1,
    maxWidth: 250,
    alignSelf: 'center',
    borderRadius: 125,
  },
  photoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  photoPlaceholderText: {
    fontSize: 14,
    color: Colors.light.muted,
  },
  photoPreview: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  selfiePreview: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    borderRadius: 125,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: RoleColors.vendor + '10',
    padding: Spacing.md,
    borderRadius: Radius.lg,
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    color: RoleColors.vendor,
    lineHeight: 18,
  },
  mapPlaceholder: {
    width: '100%',
    aspectRatio: 1.5,
    backgroundColor: Colors.light.secondary,
    borderRadius: Radius.xl,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  mapPlaceholderText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.muted,
  },
  mapPlaceholderSubtext: {
    fontSize: 14,
    color: Colors.light.muted,
  },
  addressInfo: {
    gap: Spacing.xs,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  addressText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  addressHint: {
    fontSize: 13,
    color: Colors.light.muted,
    marginLeft: 28,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.light.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  categoryName: {
    fontSize: 14,
    color: Colors.light.foreground,
  },
  selectedCount: {
    fontSize: 14,
    color: Colors.light.muted,
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    backgroundColor: Colors.light.background,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  backButton: {
    flex: 1,
  },
  nextButton: {
    flex: 2,
  },
  // Camera styles
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'space-between',
    paddingVertical: Spacing.xl,
  },
  cameraCloseButton: {
    alignSelf: 'flex-start',
    marginLeft: Spacing.lg,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraGuide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  documentFrame: {
    width: width - 60,
    aspectRatio: 1.6,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    borderRadius: Radius.lg,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: Spacing.md,
  },
  selfieFrame: {
    width: 200,
    height: 200,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    borderRadius: 100,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: Spacing.md,
  },
  cameraInstructions: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.sm,
  },
  captureButton: {
    alignSelf: 'center',
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButtonInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
  },
});

