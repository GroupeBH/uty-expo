import { Tabs } from 'expo-router';
import React from 'react';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors, RoleColors } from '@/constants/theme';
import { AnimatedTabBar } from '@/components/animated-tab-bar';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function CourierTabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      tabBar={(props) => (
        <AnimatedTabBar 
          {...props} 
          activeColor={RoleColors.courier}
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
              name="house.fill" 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="missions"
        options={{
          title: 'Missions',
          tabBarIcon: ({ color, size }) => (
            <IconSymbol 
              size={size}
              name="list.bullet" 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: 'Carte',
          tabBarIcon: ({ color, size }) => (
            <IconSymbol 
              size={size}
              name="map.fill" 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="earnings"
        options={{
          title: 'Gains',
          tabBarIcon: ({ color, size }) => (
            <IconSymbol 
              size={size}
              name="dollarsign.circle.fill" 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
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
