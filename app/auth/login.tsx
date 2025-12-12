import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors, Spacing, Radius, RoleColors } from '@/constants/theme';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useLoginMutation } from '@/state/services/auth.api';
import { useLazyGetMeQuery } from '@/state/services/user.api';

export default function LoginScreen() {
  const router = useRouter();
  const { role = 'client' } = useLocalSearchParams<{ role?: string }>();

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [login, { isLoading }] = useLoginMutation();
  const [getMe] = useLazyGetMeQuery();

  const handleLogin = async () => {
    if (!phone.trim() || !password.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    try {
      await login({ phone: phone.trim(), password }).unwrap();
      
      // Récupérer les infos utilisateur
      const user = await getMe().unwrap();
      
      // Rediriger selon le rôle de l'utilisateur
      if (user.roles.includes('seller')) {
        router.replace('/(vendor-tabs)/dashboard' as any);
      } else if (user.roles.includes('courier')) {
        router.replace('/(courier-tabs)/dashboard' as any);
      } else {
        router.replace('/(client-tabs)/index' as any);
      }
    } catch (error: any) {
      const message = error?.data?.message || error?.message || 'Identifiants incorrects';
      Alert.alert('Erreur de connexion', message);
    }
  };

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

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <IconSymbol name="chevron.left" size={24} color={Colors.light.foreground} />
      </TouchableOpacity>

      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={require('@/assets/images/uty-transparent.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.welcomeText}>Bienvenue sur UTY</Text>
        <View style={[styles.roleBadge, { backgroundColor: getRoleColor() + '20' }]}>
          <Text style={[styles.roleText, { color: getRoleColor() }]}>
            Connexion {getRoleLabel()}
          </Text>
        </View>
      </View>

      {/* Login Form */}
      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Numéro de téléphone</Text>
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
          loading={isLoading}
          style={[styles.loginButton, { backgroundColor: getRoleColor() }]}
        >
          Se connecter
        </Button>

        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={[styles.forgotPasswordText, { color: getRoleColor() }]}>
            Mot de passe oublié ?
          </Text>
        </TouchableOpacity>
      </View>

      {/* Divider */}
      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>ou</Text>
        <View style={styles.dividerLine} />
      </View>

      {/* Social Login */}
      <View style={styles.socialButtons}>
        <TouchableOpacity style={styles.socialButton}>
          <IconSymbol name="envelope.fill" size={20} color="#EA4335" />
          <Text style={styles.socialButtonText}>Google</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.socialButton}>
          <IconSymbol name="f.circle.fill" size={20} color="#1877F2" />
          <Text style={styles.socialButtonText}>Facebook</Text>
        </TouchableOpacity>
      </View>

      {/* Sign Up Link */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Pas encore de compte ? </Text>
        <TouchableOpacity onPress={() => router.push(`/auth/signup?role=${role}`)}>
          <Text style={[styles.signupLink, { color: getRoleColor() }]}>Créer un compte</Text>
        </TouchableOpacity>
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
  backButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    backgroundColor: Colors.light.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: Spacing.md,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.light.foreground,
    marginBottom: Spacing.sm,
  },
  roleBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
  },
  roleText: {
    fontSize: 14,
    fontWeight: '600',
  },
  form: {
    gap: Spacing.md,
    marginBottom: Spacing.xl,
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
  forgotPassword: {
    alignItems: 'center',
  },
  forgotPasswordText: {
    fontSize: 14,
    fontWeight: '500',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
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
  socialButtons: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
    backgroundColor: Colors.light.card,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  socialButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: Colors.light.muted,
  },
  signupLink: {
    fontSize: 14,
    fontWeight: '700',
  },
});
