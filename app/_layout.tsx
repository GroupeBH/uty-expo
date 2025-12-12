import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import 'react-native-reanimated';

import AppProviders from '@/providers/AppProviders';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppDispatch, useAppSelector } from '@/state/store';
import { loadAppState, persistAppState, selectHasSeenWelcome, selectIsAppInitialized, selectActiveRole } from '@/state/slices/appSlice';
import { selectIsAuthenticated, selectUserRoles } from '@/state/slices/authSlice';
import { Colors } from '@/constants/theme';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const segments = useSegments();
  const dispatch = useAppDispatch();

  const isAppInitialized = useAppSelector(selectIsAppInitialized);
  const hasSeenWelcome = useAppSelector(selectHasSeenWelcome);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const userRoles = useAppSelector(selectUserRoles);
  const activeRole = useAppSelector(selectActiveRole);

  // Load app state on mount
  useEffect(() => {
    dispatch(loadAppState());
  }, [dispatch]);

  // Handle navigation based on app state
  useEffect(() => {
    if (!isAppInitialized) return;

    const inAuthGroup = segments[0] === 'auth';
    const inWelcome = segments[0] === 'welcome';
    const inUpgrade = segments[0] === 'upgrade';

    // First time user - show welcome
    if (!hasSeenWelcome && !inWelcome) {
      router.replace('/welcome');
      return;
    }

    // Don't redirect if in auth or upgrade flow
    if (inAuthGroup || inWelcome || inUpgrade) return;

    // Route based on active role for authenticated users
    if (isAuthenticated && activeRole) {
      const currentTab = segments[0];
      
      if (activeRole === 'seller' && currentTab !== '(vendor-tabs)' && userRoles.includes('seller')) {
        router.replace('/(vendor-tabs)/dashboard' as any);
      } else if (activeRole === 'courier' && currentTab !== '(courier-tabs)' && userRoles.includes('courier')) {
        router.replace('/(courier-tabs)/dashboard' as any);
      }
    }
  }, [isAppInitialized, hasSeenWelcome, isAuthenticated, activeRole, userRoles, segments]);

  // Hide splash screen when initialized
  useEffect(() => {
    if (isAppInitialized) {
      SplashScreen.hideAsync();
    }
  }, [isAppInitialized]);

  // Show loading while initializing
  if (!isAppInitialized) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors[colorScheme ?? 'light'].background }}>
        <ActivityIndicator size="large" color={Colors[colorScheme ?? 'light'].primary} />
      </View>
    );
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
        <Stack.Screen name="auth/login" options={{ headerShown: false }} />
        <Stack.Screen name="auth/signup" options={{ headerShown: false }} />
        <Stack.Screen 
          name="auth/modal" 
          options={{ 
            presentation: 'modal',
            headerShown: false,
          }} 
        />
        
        {/* Client Tabs */}
        <Stack.Screen name="(client-tabs)" options={{ headerShown: false }} />
        
        {/* Vendor Tabs */}
        <Stack.Screen name="(vendor-tabs)" options={{ headerShown: false }} />
        
        {/* Courier Tabs */}
        <Stack.Screen name="(courier-tabs)" options={{ headerShown: false }} />
        
        {/* Upgrade Screens */}
        <Stack.Screen 
          name="upgrade/vendor" 
          options={{ 
            headerShown: true, 
            title: 'Devenir Vendeur',
            presentation: 'modal',
          }} 
        />
        <Stack.Screen 
          name="upgrade/courier" 
          options={{ 
            headerShown: true, 
            title: 'Devenir Livreur',
            presentation: 'modal',
          }} 
        />
        
        {/* Shared Screens */}
        <Stack.Screen name="product/[id]" options={{ headerShown: true, title: 'Produit' }} />
        <Stack.Screen name="orders/[id]" options={{ headerShown: true, title: 'Commande' }} />
        <Stack.Screen name="seller/create/manual" options={{ headerShown: true, title: 'Creer une annonce' }} />
        <Stack.Screen name="seller/create/text-ai" options={{ headerShown: true, title: 'Creer via IA Texte' }} />
        <Stack.Screen name="seller/create/audio-ai" options={{ headerShown: true, title: 'Creer via IA Audio' }} />
        <Stack.Screen name="seller/inventory" options={{ headerShown: true, title: 'Inventaire' }} />
        <Stack.Screen name="courier/mission/[id]" options={{ headerShown: true, title: 'Mission' }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AppProviders>
      <RootLayoutNav />
    </AppProviders>
  );
}
