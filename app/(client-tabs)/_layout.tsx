import { Tabs } from 'expo-router';
import React from 'react';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors, RoleColors } from '@/constants/theme';
import { AnimatedTabBar } from '@/components/animated-tab-bar';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ClientTabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      tabBar={(props) => (
        <AnimatedTabBar 
          {...props} 
          activeColor={RoleColors.client}
          inactiveColor={Colors[colorScheme ?? 'light'].muted}
        />
      )}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color, size }) => (
            <IconSymbol 
              size={size}
              name="house.fill" 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Recherche',
          tabBarIcon: ({ color, size }) => (
            <IconSymbol 
              size={size}
              name="magnifyingglass.circle.fill" 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Panier',
          tabBarIcon: ({ color, size }) => (
            <IconSymbol 
              size={size}
              name="cart.fill" 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Commandes',
          tabBarIcon: ({ color, size }) => (
            <IconSymbol 
              size={size}
              name="shippingbox.fill" 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: 'Compte',
          tabBarIcon: ({ color, size }) => (
            <IconSymbol 
              size={size}
              name="person.crop.circle.fill" 
              color={color} 
            />
          ),
        }}
      />
    </Tabs>
  );
}
