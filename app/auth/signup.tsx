import { Button } from '@/components/ui/button';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Input } from '@/components/ui/input';
import { Colors, Radius, RoleColors, Spacing } from '@/constants/theme';
import { useRegisterMutation } from '@/state/services/auth.api';
import type { UserRole } from '@/state/services/types';
import { useLazyGetMeQuery } from '@/state/services/user.api';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');
const TOTAL_STEPS = 4;

// Catégories disponibles
const CATEGORIES = [
  { id: 'electronics', name: 'Electronique', icon: 'desktopcomputer', color: '#3B82F6' },
  { id: 'fashion', name: 'Mode', icon: 'tshirt.fill', color: '#EC4899' },
  { id: 'home', name: 'Maison', icon: 'house.fill', color: '#10B981' },
  { id: 'beauty', name: 'Beaute', icon: 'sparkles', color: '#8B5CF6' },
  { id: 'sports', name: 'Sports', icon: 'sportscourt.fill', color: '#F59E0B' },
  { id: 'books', name: 'Livres', icon: 'book.fill', color: '#6366F1' },
  { id: 'auto', name: 'Auto-Moto', icon: 'car.fill', color: '#EF4444' },
  { id: 'food', name: 'Alimentation', icon: 'cart.fill', color: '#22C55E' },
];

export default function SignupScreen() {
  const router = useRouter();
  const { role = 'client' } = useLocalSearchParams<{ role?: string }>();
  const scrollRef = useRef<ScrollView>(null);
  const progressAnim = useRef(new Animated.Value(1)).current;

  // Step state
  const [currentStep, setCurrentStep] = useState(1);

  // Form data
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [register, { isLoading }] = useRegisterMutation();
  const [getMe] = useLazyGetMeQuery();

  const getRoleColor = () => {
    switch (role) {
      case 'vendor': return RoleColors.vendor;
      case 'courier': return RoleColors.courier;
      default: return RoleColors.client;
    }
  };

  const getRoleLabel = () => {
    switch (role) {
      case 'vendor': return 'Vendeur';
      case 'courier': return 'Livreur';
      default: return 'Client';
    }
  };

  const animateProgress = (step: number) => {
    Animated.spring(progressAnim, {
      toValue: step,
      useNativeDriver: false,
      tension: 50,
      friction: 7,
    }).start();
  };

  const goToStep = (step: number) => {
    if (step < 1 || step > TOTAL_STEPS) return;
    setCurrentStep(step);
    animateProgress(step);
  };

  const validateStep1 = () => {
    if (!phone.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer votre numéro de téléphone');
      return false;
    }
    if (password.length < 6) {
      Alert.alert('Erreur', 'Le mot de passe doit contenir au moins 6 caractères');
      return false;
    }
    if (password !== confirmPassword) {
      Alert.alert('Erreur', 'Les mots de passe ne correspondent pas');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!firstName.trim() || !lastName.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer votre nom et prénom');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (currentStep === 1 && !validateStep1()) return;
    if (currentStep === 2 && !validateStep2()) return;
    
    if (currentStep < TOTAL_STEPS) {
      goToStep(currentStep + 1);
    } else {
      handleSignup();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      goToStep(currentStep - 1);
    } else {
      router.back();
    }
  };

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handlePickAvatar = () => {
    // TODO: Implement image picker
    Alert.alert('Photo de profil', 'Fonctionnalité à venir avec expo-image-picker');
  };

  const handleSignup = async () => {
    if (!acceptTerms) {
      Alert.alert('Erreur', 'Veuillez accepter les conditions d\'utilisation');
      return;
    }

    const roles: UserRole[] = ['buyer'];
    if (role === 'vendor') roles.push('seller');
    if (role === 'courier') roles.push('courier');

    try {
      await register({ phone: phone.trim(), password, roles }).unwrap();
      const user = await getMe().unwrap();

      // TODO: Update profile with firstName, lastName, email, avatar, preferences

      if (user.roles.includes('seller')) {
        router.replace('/(vendor-tabs)/dashboard' as any);
      } else if (user.roles.includes('courier')) {
        router.replace('/(courier-tabs)/dashboard' as any);
      } else {
        router.replace('/(client-tabs)/index' as any);
      }
    } catch (error: any) {
      const message = error?.data?.message || error?.message || 'Erreur lors de l\'inscription';
      Alert.alert('Erreur', message);
    }
  };

  const progressWidth = progressAnim.interpolate({
    inputRange: [1, TOTAL_STEPS],
    outputRange: ['25%', '100%'],
  });

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      <View style={styles.progressTrack}>
        <Animated.View
          style={[
            styles.progressFill,
            { width: progressWidth, backgroundColor: getRoleColor() },
          ]}
        />
      </View>
      <View style={styles.stepsRow}>
        {[1, 2, 3, 4].map((step) => (
          <View key={step} style={styles.stepItem}>
            <View
              style={[
                styles.stepCircle,
                currentStep >= step && { backgroundColor: getRoleColor(), borderColor: getRoleColor() },
              ]}
            >
              {currentStep > step ? (
                <IconSymbol name="checkmark" size={14} color="#FFFFFF" />
              ) : (
                <Text
                  style={[
                    styles.stepNumber,
                    currentStep >= step && { color: '#FFFFFF' },
                  ]}
                >
                  {step}
                </Text>
              )}
            </View>
            <Text style={[styles.stepLabel, currentStep >= step && { color: getRoleColor() }]}>
              {step === 1 ? 'Compte' : step === 2 ? 'Profil' : step === 3 ? 'Photo' : 'Goûts'}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );

  const renderStep1 = () => (
    <View style={styles.stepContent}>
      <View style={styles.stepHeader}>
        <View style={[styles.stepIconCircle, { backgroundColor: getRoleColor() + '20' }]}>
          <IconSymbol name="lock.fill" size={32} color={getRoleColor()} />
        </View>
        <Text style={styles.stepTitle}>Creez votre compte</Text>
        <Text style={styles.stepSubtitle}>
          Commencons par securiser votre espace
        </Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Numéro de téléphone</Text>
          <Input
            placeholder="+243 XXX XXX XXX"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            leftSlot={<IconSymbol name="phone.fill" size={20} color={Colors.light.muted} />}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Mot de passe</Text>
          <Input
            placeholder="Au moins 6 caractères"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            leftSlot={<IconSymbol name="lock.fill" size={20} color={Colors.light.muted} />}
            rightSlot={
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <IconSymbol
                  name={showPassword ? 'eye.slash.fill' : 'eye.fill'}
                  size={20}
                  color={Colors.light.muted}
                />
              </TouchableOpacity>
            }
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Confirmer le mot de passe</Text>
          <Input
            placeholder="Répétez le mot de passe"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showPassword}
            leftSlot={<IconSymbol name="lock.fill" size={20} color={Colors.light.muted} />}
          />
        </View>
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContent}>
      <View style={styles.stepHeader}>
        <View style={[styles.stepIconCircle, { backgroundColor: getRoleColor() + '20' }]}>
          <IconSymbol name="person.fill" size={32} color={getRoleColor()} />
        </View>
        <Text style={styles.stepTitle}>Parlez-nous de vous</Text>
        <Text style={styles.stepSubtitle}>
          Ces informations nous aident a personnaliser votre experience
        </Text>
      </View>

      <View style={styles.form}>
        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.label}>Prénom *</Text>
            <Input
              placeholder="Jean"
              value={firstName}
              onChangeText={setFirstName}
            />
          </View>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.label}>Nom *</Text>
            <Input
              placeholder="Kabongo"
              value={lastName}
              onChangeText={setLastName}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email (optionnel)</Text>
          <Input
            placeholder="jean@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            leftSlot={<IconSymbol name="envelope.fill" size={20} color={Colors.light.muted} />}
          />
          <Text style={styles.hint}>
            Pour recevoir des notifications et récupérer votre compte
          </Text>
        </View>
      </View>

      <View style={[styles.tipCard, { backgroundColor: getRoleColor() + '15', borderColor: getRoleColor() + '30' }]}>
        <IconSymbol name="lightbulb.fill" size={20} color={getRoleColor()} />
        <Text style={[styles.tipText, { color: getRoleColor() }]}>
          Un email verifie vous donne acces a des fonctionnalites exclusives !
        </Text>
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContent}>
      <View style={styles.stepHeader}>
        <View style={[styles.stepIconCircle, { backgroundColor: getRoleColor() + '20' }]}>
          <IconSymbol name="photo" size={32} color={getRoleColor()} />
        </View>
        <Text style={styles.stepTitle}>Ajoutez votre photo</Text>
        <Text style={styles.stepSubtitle}>
          Montrez-vous sous votre meilleur jour
        </Text>
      </View>

      <TouchableOpacity style={styles.avatarPicker} onPress={handlePickAvatar}>
        {avatarUri ? (
          <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
        ) : (
          <View style={[styles.avatarPlaceholder, { borderColor: getRoleColor() }]}>
            <IconSymbol name="person.fill" size={48} color={getRoleColor()} />
            <View style={[styles.avatarBadge, { backgroundColor: getRoleColor() }]}>
              <IconSymbol name="plus" size={16} color="#FFFFFF" />
            </View>
          </View>
        )}
        <Text style={[styles.avatarHint, { color: getRoleColor() }]}>
          Touchez pour ajouter une photo
        </Text>
      </TouchableOpacity>

      <View style={styles.avatarTips}>
        <Text style={styles.avatarTipsTitle}>Conseils pour une bonne photo :</Text>
        <View style={styles.avatarTip}>
          <IconSymbol name="checkmark" size={14} color="#10B981" />
          <Text style={styles.tipContent}>Visage bien visible et eclaire</Text>
        </View>
        <View style={styles.avatarTip}>
          <IconSymbol name="checkmark" size={14} color="#10B981" />
          <Text style={styles.tipContent}>Fond neutre de preference</Text>
        </View>
        <View style={styles.avatarTip}>
          <IconSymbol name="checkmark" size={14} color="#10B981" />
          <Text style={styles.tipContent}>Sourire naturel</Text>
        </View>
      </View>

      <TouchableOpacity onPress={() => goToStep(4)} style={styles.skipLink}>
        <Text style={styles.skipText}>Passer cette étape</Text>
      </TouchableOpacity>
    </View>
  );

  const renderStep4 = () => (
    <View style={styles.stepContent}>
      <View style={styles.stepHeader}>
        <View style={[styles.stepIconCircle, { backgroundColor: getRoleColor() + '20' }]}>
          <IconSymbol name="star.fill" size={32} color={getRoleColor()} />
        </View>
        <Text style={styles.stepTitle}>Vos centres d interet</Text>
        <Text style={styles.stepSubtitle}>
          Selectionnez au moins 3 categories pour personnaliser votre feed
        </Text>
      </View>

      <View style={styles.categoriesGrid}>
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategories.includes(category.id);
          return (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryCard,
                isSelected && { backgroundColor: category.color + '20', borderColor: category.color },
              ]}
              onPress={() => toggleCategory(category.id)}
            >
              <IconSymbol 
                name={category.icon as any} 
                size={28} 
                color={isSelected ? category.color : Colors.light.muted} 
              />
              <Text
                style={[
                  styles.categoryName,
                  isSelected && { color: category.color, fontWeight: '700' },
                ]}
              >
                {category.name}
              </Text>
              {isSelected && (
                <View style={[styles.categoryCheck, { backgroundColor: category.color }]}>
                  <IconSymbol name="checkmark" size={12} color="#FFFFFF" />
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.selectedCount}>
        <Text style={styles.selectedCountText}>
          {selectedCategories.length} sélectionnée{selectedCategories.length > 1 ? 's' : ''}
        </Text>
        {selectedCategories.length >= 3 && (
          <View style={[styles.badge, { backgroundColor: getRoleColor() }]}>
            <IconSymbol name="checkmark" size={12} color="#FFFFFF" />
            <Text style={styles.badgeText}>Parfait !</Text>
          </View>
        )}
      </View>

      {/* Terms */}
      <TouchableOpacity
        style={styles.termsRow}
        onPress={() => setAcceptTerms(!acceptTerms)}
      >
        <View
          style={[
            styles.checkbox,
            acceptTerms && { backgroundColor: getRoleColor(), borderColor: getRoleColor() },
          ]}
        >
          {acceptTerms && <IconSymbol name="checkmark" size={14} color="#FFFFFF" />}
        </View>
        <Text style={styles.termsText}>
          J'accepte les{' '}
          <Text style={[styles.termsLink, { color: getRoleColor() }]}>conditions d'utilisation</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <IconSymbol name="chevron.left" size={24} color={Colors.light.foreground} />
        </TouchableOpacity>
        <View style={[styles.roleBadge, { backgroundColor: getRoleColor() + '20' }]}>
          <Text style={[styles.roleText, { color: getRoleColor() }]}>
            {getRoleLabel()}
          </Text>
        </View>
      </View>

      {/* Progress */}
      {renderStepIndicator()}

      {/* Content */}
      <ScrollView
        ref={scrollRef}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}
        {currentStep === 4 && renderStep4()}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Button
          variant="primary"
          size="lg"
          onPress={handleNext}
          loading={isLoading}
          style={{ backgroundColor: getRoleColor() }}
        >
          {currentStep === TOTAL_STEPS ? 'Créer mon compte' : 'Continuer'}
        </Button>

        {currentStep === 1 && (
          <View style={styles.loginRow}>
            <Text style={styles.loginText}>Déjà un compte ? </Text>
            <TouchableOpacity onPress={() => router.push(`/auth/login?role=${role}`)}>
              <Text style={[styles.loginLink, { color: getRoleColor() }]}>Se connecter</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    backgroundColor: Colors.light.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  roleBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
  },
  roleText: {
    fontSize: 13,
    fontWeight: '700',
  },
  stepIndicator: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  progressTrack: {
    height: 4,
    backgroundColor: Colors.light.border,
    borderRadius: 2,
    marginBottom: Spacing.md,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  stepsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stepItem: {
    alignItems: 'center',
    gap: 4,
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.light.background,
    borderWidth: 2,
    borderColor: Colors.light.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumber: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.light.muted,
  },
  stepLabel: {
    fontSize: 11,
    color: Colors.light.muted,
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100,
  },
  stepContent: {
    paddingTop: Spacing.md,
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
  hint: {
    fontSize: 12,
    color: Colors.light.muted,
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1,
    marginTop: Spacing.xl,
    gap: Spacing.sm,
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  },
  avatarPicker: {
    alignItems: 'center',
    marginVertical: Spacing.xl,
  },
  avatarPlaceholder: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: Colors.light.secondary,
    borderWidth: 3,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  avatarImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: Spacing.md,
  },
  avatarBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: Colors.light.background,
  },
  avatarHint: {
    fontSize: 15,
    fontWeight: '600',
  },
  avatarTips: {
    backgroundColor: Colors.light.secondary,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  avatarTipsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.foreground,
    marginBottom: Spacing.xs,
  },
  avatarTip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  tipContent: {
    fontSize: 14,
    color: Colors.light.muted,
  },
  skipLink: {
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
  skipText: {
    fontSize: 14,
    color: Colors.light.muted,
    textDecorationLine: 'underline',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  categoryCard: {
    width: (width - Spacing.lg * 2 - Spacing.sm * 3) / 4,
    aspectRatio: 0.9,
    backgroundColor: Colors.light.card,
    borderRadius: Radius.lg,
    borderWidth: 2,
    borderColor: Colors.light.border,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xs,
    gap: 4,
  },
  categoryName: {
    fontSize: 11,
    color: Colors.light.foreground,
    textAlign: 'center',
    fontWeight: '500',
  },
  categoryCheck: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedCount: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  selectedCountText: {
    fontSize: 14,
    color: Colors.light.muted,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.light.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  termsText: {
    flex: 1,
    fontSize: 13,
    color: Colors.light.muted,
  },
  termsLink: {
    fontWeight: '600',
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.light.background,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  loginText: {
    fontSize: 14,
    color: Colors.light.muted,
  },
  loginLink: {
    fontSize: 14,
    fontWeight: '700',
  },
});
