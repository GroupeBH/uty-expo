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
import { useUpgradeToCourierMutation } from '@/state/services/user.api';
import { setActiveRole } from '@/state/slices/appSlice';
import { useAppDispatch } from '@/state/store';
import type { DeliveryMode } from '@/state/services/types';

const { width } = Dimensions.get('window');
const TOTAL_STEPS = 4;

const DELIVERY_MODES: { id: DeliveryMode; name: string; icon: string; description: string }[] = [
  { id: 'moto', name: 'Moto', icon: 'car.fill', description: 'Livraisons rapides en ville' },
  { id: 'velo', name: 'Velo', icon: 'figure.walk', description: 'Ecologique et economique' },
  { id: 'voiture', name: 'Voiture', icon: 'car.fill', description: 'Pour les gros colis' },
  { id: 'a_pied', name: 'A pied', icon: 'figure.walk', description: 'Courtes distances' },
];

export default function UpgradeCourierScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const progressAnim = useRef(new Animated.Value(0)).current;

  const [currentStep, setCurrentStep] = useState(1);
  const [documentPhoto, setDocumentPhoto] = useState<string | null>(null);
  const [selfiePhoto, setSelfiePhoto] = useState<string | null>(null);
  const [selectedModes, setSelectedModes] = useState<DeliveryMode[]>([]);
  const [cameraMode, setCameraMode] = useState<'document' | 'selfie' | null>(null);
  const [cameraFacing, setCameraFacing] = useState<CameraType>('back');

  // Coverage zone
  const [coverageZone, setCoverageZone] = useState({
    center: { latitude: -4.4419, longitude: 15.2663 },
    radiusKm: 10,
  });

  const [upgradeToCourier, { isLoading }] = useUpgradeToCourierMutation();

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

  const toggleDeliveryMode = (mode: DeliveryMode) => {
    setSelectedModes((prev) =>
      prev.includes(mode)
        ? prev.filter((m) => m !== mode)
        : [...prev, mode]
    );
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return !!documentPhoto;
      case 2:
        return !!selfiePhoto;
      case 3:
        return selectedModes.length >= 1;
      case 4:
        return coverageZone.radiusKm > 0;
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
    if (!documentPhoto || !selfiePhoto || selectedModes.length === 0) {
      Alert.alert('Erreur', 'Veuillez completer toutes les etapes');
      return;
    }

    try {
      await upgradeToCourier({
        documentBase64: documentPhoto,
        selfieBase64: selfiePhoto,
        deliveryModes: selectedModes,
        coverageZone,
      }).unwrap();

      dispatch(setActiveRole('courier'));
      Alert.alert(
        'Felicitations!',
        'Votre demande a ete soumise. Vous recevrez une notification une fois votre compte livreur active.',
        [{ text: 'OK', onPress: () => router.replace('/(courier-tabs)/dashboard' as any) }]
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
              <View style={[styles.stepIconCircle, { backgroundColor: RoleColors.courier + '20' }]}>
                <IconSymbol name="creditcard.fill" size={32} color={RoleColors.courier} />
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

            <View style={[styles.tipCard, { backgroundColor: RoleColors.courier + '10' }]}>
              <IconSymbol name="lightbulb.fill" size={20} color={RoleColors.courier} />
              <Text style={[styles.tipText, { color: RoleColors.courier }]}>
                Assurez-vous que le document est bien eclaire et lisible
              </Text>
            </View>
          </View>
        );

      case 2:
        return (
          <View style={styles.stepContent}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepIconCircle, { backgroundColor: RoleColors.courier + '20' }]}>
                <IconSymbol name="person.fill" size={32} color={RoleColors.courier} />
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
              <View style={[styles.stepIconCircle, { backgroundColor: RoleColors.courier + '20' }]}>
                <IconSymbol name="shippingbox.fill" size={32} color={RoleColors.courier} />
              </View>
              <Text style={styles.stepTitle}>Mode de livraison</Text>
              <Text style={styles.stepSubtitle}>
                Comment allez-vous effectuer vos livraisons ?
              </Text>
            </View>

            <View style={styles.modesGrid}>
              {DELIVERY_MODES.map((mode) => {
                const isSelected = selectedModes.includes(mode.id);
                return (
                  <TouchableOpacity
                    key={mode.id}
                    style={[
                      styles.modeCard,
                      isSelected && {
                        backgroundColor: RoleColors.courier + '20',
                        borderColor: RoleColors.courier,
                      },
                    ]}
                    onPress={() => toggleDeliveryMode(mode.id)}
                  >
                    <IconSymbol
                      name={mode.icon as any}
                      size={32}
                      color={isSelected ? RoleColors.courier : Colors.light.muted}
                    />
                    <Text
                      style={[
                        styles.modeName,
                        isSelected && { color: RoleColors.courier, fontWeight: '700' },
                      ]}
                    >
                      {mode.name}
                    </Text>
                    <Text style={styles.modeDescription}>{mode.description}</Text>
                    {isSelected && (
                      <View style={[styles.modeCheck, { backgroundColor: RoleColors.courier }]}>
                        <IconSymbol name="checkmark" size={12} color="#FFFFFF" />
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.selectedCount}>
              {selectedModes.length} mode(s) selectionne(s)
            </Text>
          </View>
        );

      case 4:
        return (
          <View style={styles.stepContent}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepIconCircle, { backgroundColor: RoleColors.courier + '20' }]}>
                <IconSymbol name="map.fill" size={32} color={RoleColors.courier} />
              </View>
              <Text style={styles.stepTitle}>Zone de couverture</Text>
              <Text style={styles.stepSubtitle}>
                Definissez votre zone de livraison
              </Text>
            </View>

            <View style={styles.mapPlaceholder}>
              <IconSymbol name="map.fill" size={64} color={Colors.light.muted} />
              <Text style={styles.mapPlaceholderText}>
                Carte interactive
              </Text>
              <Text style={styles.mapPlaceholderSubtext}>
                Kinshasa, RDC
              </Text>
            </View>

            <View style={styles.radiusSelector}>
              <Text style={styles.radiusLabel}>Rayon de couverture</Text>
              <View style={styles.radiusButtons}>
                {[5, 10, 15, 20].map((km) => (
                  <TouchableOpacity
                    key={km}
                    style={[
                      styles.radiusButton,
                      coverageZone.radiusKm === km && {
                        backgroundColor: RoleColors.courier,
                        borderColor: RoleColors.courier,
                      },
                    ]}
                    onPress={() => setCoverageZone((prev) => ({ ...prev, radiusKm: km }))}
                  >
                    <Text
                      style={[
                        styles.radiusButtonText,
                        coverageZone.radiusKm === km && { color: '#FFFFFF' },
                      ]}
                    >
                      {km} km
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={[styles.tipCard, { backgroundColor: RoleColors.courier + '10' }]}>
              <IconSymbol name="lightbulb.fill" size={20} color={RoleColors.courier} />
              <Text style={[styles.tipText, { color: RoleColors.courier }]}>
                Vous pourrez modifier votre zone de couverture plus tard
              </Text>
            </View>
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
                backgroundColor: RoleColors.courier,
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
            { backgroundColor: canProceed() ? RoleColors.courier : Colors.light.muted },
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
    padding: Spacing.md,
    borderRadius: Radius.lg,
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  modesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  modeCard: {
    width: (width - Spacing.lg * 2 - Spacing.md) / 2,
    backgroundColor: Colors.light.card,
    borderRadius: Radius.xl,
    borderWidth: 2,
    borderColor: Colors.light.border,
    padding: Spacing.lg,
    alignItems: 'center',
    gap: Spacing.sm,
    position: 'relative',
  },
  modeName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  modeDescription: {
    fontSize: 12,
    color: Colors.light.muted,
    textAlign: 'center',
  },
  modeCheck: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedCount: {
    fontSize: 14,
    color: Colors.light.muted,
    textAlign: 'center',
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
  radiusSelector: {
    marginBottom: Spacing.lg,
  },
  radiusLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.foreground,
    marginBottom: Spacing.sm,
  },
  radiusButtons: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  radiusButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.light.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.light.border,
    alignItems: 'center',
  },
  radiusButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.foreground,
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

