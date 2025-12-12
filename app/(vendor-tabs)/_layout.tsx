import { Tabs } from 'expo-router';
import React from 'react';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors, RoleColors } from '@/constants/theme';
import { AnimatedTabBar } from '@/components/animated-tab-bar';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function VendorTabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      tabBar={(props) => (
        <AnimatedTabBar 
          {...props} 
          activeColor={RoleColors.vendor}
          inactiveColor={Colors[colorScheme ?? 'light'].muted}
        />
      )}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Tableau de bord',
          tabBarIcon: ({ color, size }) => (
            <IconSymbol 
              size={size}
              name="chart.bar.fill" 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="products"
        options={{
          title: 'Produits',
          tabBarIcon: ({ color, size }) => (
            <IconSymbol 
              size={size}
              name="square.grid.2x2.fill" 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          title: 'Ajouter',
          tabBarIcon: ({ color, size }) => (
            <IconSymbol 
              size={size}
              name="plus.circle.fill" 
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
        name="settings"
        options={{
          title: 'Parametres',
          tabBarIcon: ({ color, size }) => (
            <IconSymbol 
              size={size}
              name="gearshape.fill" 
              color={color} 
            />
          ),
        }}
      />
    </Tabs>
  );
}
