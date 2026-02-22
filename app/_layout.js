import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { LanguageProvider } from '../context/LanguageContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import Splash from '@/components/Splash';
import { useRouter } from 'expo-router';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Ensure onboarding runs first if user data missing
    async function checkOnboarding() {
      try {
        const name = await AsyncStorage.getItem('userName');
        const age = await AsyncStorage.getItem('userAge');
        if (!name || !age) {
          router.replace('/onboarding');
        }
      } catch (e) {
        console.warn('Error checking onboarding', e);
      } finally {
        setChecking(false);
      }
    }
    checkOnboarding();
  }, []);

  return (
    <LanguageProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Splash />
        <Stack screenOptions={{ headerShown: false }} />
        <StatusBar style="auto" />
      </ThemeProvider>
    </LanguageProvider>
  );
}
