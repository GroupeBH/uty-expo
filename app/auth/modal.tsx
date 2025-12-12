import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useLoginMutation } from '@/state/services/auth.api';
import { useLazyGetMeQuery } from '@/state/services/user.api';
import { executeGlobalPendingAction, clearGlobalPendingAction } from '@/hooks/use-auth-gate';

/**
 * Modal login screen for lazy authentication.
 * Used when a non-authenticated user tries to perform a protected action.
 */
export default function AuthModalScreen() {
  const router = useRouter();

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');

  const [login, { isLoading: isLoginLoading }] = useLoginMutation();
  const [getMe] = useLazyGetMeQuery();

  const handleClose = () => {
    clearGlobalPendingAction();
    router.back();
  };

  const handleLogin = async () => {
    if (!phone.trim() || !password.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    try {
      await login({ phone: phone.trim(), password }).unwrap();
      await getMe().unwrap();
      
      // Execute the pending action after successful login
      executeGlobalPendingAction();
      
      router.back();
    } catch (error: any) {
      const message = error?.data?.message || error?.message || 'Identifiants incorrects';
      Alert.alert('Erreur de connexion', message);
    }
  };

  const handleSignup = () => {
    clearGlobalPendingAction();
    router.replace('/auth/signup?role=client');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.modalContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <IconSymbol name="xmark" size={20} color={Colors.light.foreground} />
          </TouchableOpacity>
          <Text style={styles.title}>Connexion requise</Text>
          <View style={{ width: 36 }} />
        </View>

        {/* Info */}
        <View style={styles.infoCard}>
          <IconSymbol name="lock.fill" size={24} color={RoleColors.client} />
          <Text style={styles.infoText}>
            Pour effectuer cette action, vous devez vous connecter ou creer un compte.
          </Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Login Form */}
          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Numero de telephone</Text>
              <Input
                placeholder="+243 XXX XXX XXX"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                autoCapitalize="none"
                leftSlot={<IconSymbol name="phone.fill" size={20} color={Colors.light.muted} />}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Mot de passe</Text>
              <Input
                placeholder="Votre mot de passe"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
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

            <Button
              variant="primary"
              size="lg"
              onPress={handleLogin}
              loading={isLoginLoading}
              style={styles.loginButton}
            >
              Se connecter
            </Button>
          </View>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>ou</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Sign Up Link */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Pas encore de compte ? </Text>
            <TouchableOpacity onPress={handleSignup}>
              <Text style={styles.signupLink}>Creer un compte</Text>
            </TouchableOpacity>
          </View>

          {/* Skip option */}
          <TouchableOpacity style={styles.skipButton} onPress={handleClose}>
            <Text style={styles.skipText}>Plus tard</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.light.background,
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    paddingTop: Spacing.md,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: Radius.full,
    backgroundColor: Colors.light.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: RoleColors.client + '10',
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: RoleColors.client + '30',
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: Colors.light.foreground,
    lineHeight: 20,
  },
  scrollView: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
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
  loginButton: {
    marginTop: Spacing.sm,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.light.border,
  },
  dividerText: {
    marginHorizontal: Spacing.md,
    fontSize: 14,
    color: Colors.light.muted,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  footerText: {
    fontSize: 14,
    color: Colors.light.muted,
  },
  signupLink: {
    fontSize: 14,
    fontWeight: '700',
    color: RoleColors.client,
  },
  skipButton: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
    marginBottom: Spacing.xxl,
  },
  skipText: {
    fontSize: 14,
    color: Colors.light.muted,
    textDecorationLine: 'underline',
  },
});

