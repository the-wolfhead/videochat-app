import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { Redirect, Tabs } from 'expo-router';
import React from 'react';
import { ActivityIndicator, View, useColorScheme } from 'react-native';
import { useAuthStore } from '../../src/store/useAuthStore'; // ✅ adjust path if needed

export default function Layout() {
  const colorScheme = useColorScheme();
  const activeColor = colorScheme === 'dark' ? '#fff' : '#0040DD';
  const inactiveColor = '#AEAEB2';

  const { user, loading } = useAuthStore();

  // ⏳ Show loading while user session is restoring
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={activeColor} />
      </View>
    );
  }

  // 🚪 Redirect if user not authenticated
  if (!user) {
    return <Redirect href="/login" />;
  }

  // ✅ Show main tab layout when user is logged in
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: inactiveColor,
        tabBarStyle: {
          height: 84,
          backgroundColor: '#FDFDFD',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.04,
          shadowRadius: 4,
          borderTopWidth: 0,
        },
        tabBarLabelStyle: {
          fontFamily: 'Montserrat',
          fontWeight: '500',
          fontSize: 9,
          lineHeight: 16,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={24}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="appointments"
        options={{
          title: 'Appointments',
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialIcons
              name={focused ? 'event-note' : 'event-available'}
              size={24}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="medkit-outline" size={24} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="wallet"
        options={{
          title: 'Wallet',
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialIcons
              name={focused ? 'account-balance-wallet' : 'account-balance-wallet'}
              size={24}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="more"
        options={{
          title: 'More',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="grid-outline" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
