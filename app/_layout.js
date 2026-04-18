import AsyncStorage from "@react-native-async-storage/async-storage";
import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import "react-native-reanimated";

import Splash from "@/components/Splash";
import { useRouter } from "expo-router";
import { LanguageProvider } from "../context/LanguageContext";
import { LocationProvider } from "../context/LocationContext";

const PrasutaTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: "#D4577A",
    background: "#FFF5F7",
    card: "#FFFFFF",
    text: "#2D1F2D",
    border: "rgba(180,120,140,0.12)",
  },
};

export default function RootLayout() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    async function checkOnboarding() {
      try {
        const name = await AsyncStorage.getItem("userName");
        const age = await AsyncStorage.getItem("userAge");
        if (!name || !age) {
          router.replace("/onboarding");
        }
      } catch (e) {
        console.warn("Error checking onboarding", e);
      } finally {
        setChecking(false);
      }
    }
    checkOnboarding();
  }, []);

  return (
    <LanguageProvider>
      <LocationProvider>
        <ThemeProvider value={PrasutaTheme}>
          <Splash />
          <Stack screenOptions={{ headerShown: false }} />
          <StatusBar style="dark" />
        </ThemeProvider>
      </LocationProvider>
    </LanguageProvider>
  );
}
