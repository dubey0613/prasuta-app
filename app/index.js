import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Logo from "../components/Logo";
import PremiumCard from "../components/PremiumCard";
import { useLanguage } from "../context/LanguageContext";
import colors from "../theme/colors";
import spacing, { radii } from "../theme/spacing";
import typography from "../theme/typography";

export default function Home() {
  const router = useRouter();
  const [name, setName] = useState("there");
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();

  useEffect(() => {
    async function load() {
      try {
        const stored = await AsyncStorage.getItem("userName");
        if (stored) setName(stored.split(" ")[0]);
      } catch (e) {
        console.warn("Failed to load user name", e);
      }
    }
    load();
  }, []);

  const items = [
    {
      key: "screening",
      icon: "🩺",
      title: t("startScreeningCard"),
      subtitle: t("quickMentalHealthCheck"),
      onPress: () => router.push("/screening"),
    },
    {
      key: "learn",
      icon: "📚",
      title: t("readGuidance"),
      subtitle: t("practicalPostpartumTips"),
      onPress: () => router.push("/content"),
    },
    {
      key: "help",
      icon: "🤝",
      title: t("findSupport"),
      subtitle: t("contactAProfessional"),
      onPress: () => router.push("/referral"),
    },
  ];

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { paddingTop: spacing.container + Math.max(insets.top, 12) },
      ]}
    >
      {/* Decorative background circles */}
      <View style={styles.bgCircle1} />
      <View style={styles.bgCircle2} />

      <View style={styles.topBar}>
        <Logo size={44} />
        <Pressable
          onPress={() => router.push("/settings")}
          style={({ pressed }) => [
            styles.settingsBtn,
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text style={styles.settingsIcon}>⚙️</Text>
        </Pressable>
      </View>

      <View style={styles.header}>
        <Text
          style={[styles.greeting, { fontSize: typography.fontSizes.h1 }]}
        >{`${t("hello")} ${name} 👋`}</Text>
        <Text
          style={[styles.subheading, { fontSize: typography.fontSizes.h3 }]}
        >
          {t("takeCareMentalWellbeing")}
        </Text>
      </View>

      {/* Motivational banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerEmoji}>🌸</Text>
        <View style={styles.bannerTextWrap}>
          <Text style={styles.bannerTitle}>{t("doingGreatMama")}</Text>
          <Text style={styles.bannerSubtitle}>{t("everyStepCounts")}</Text>
        </View>
      </View>

      <View style={styles.cardsWrap}>
        {items.map((it, idx) => (
          <PremiumCard
            key={it.key}
            icon={it.icon}
            title={it.title}
            subtitle={it.subtitle}
            variant={idx + 1}
            onPress={it.onPress}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.container,
    backgroundColor: colors.background,
    minHeight: "100%",
  },
  bgCircle1: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    right: -80,
    top: -60,
    backgroundColor: colors.accent,
    opacity: 0.3,
  },
  bgCircle2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    left: -60,
    top: 200,
    backgroundColor: colors.primaryLight,
    opacity: 0.15,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  settingsBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  settingsIcon: { fontSize: 22 },
  header: { paddingBottom: spacing.md },
  greeting: { fontWeight: "900", color: colors.textPrimary, marginBottom: 6 },
  subheading: { color: colors.textSecondary, opacity: 0.95 },
  banner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: radii.medium,
    padding: 20,
    marginBottom: spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  bannerEmoji: { fontSize: 32, marginRight: 16 },
  bannerTextWrap: { flex: 1 },
  bannerTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.textPrimary,
    marginBottom: 4,
  },
  bannerSubtitle: { fontSize: 13, color: colors.textSecondary },
  cardsWrap: { paddingBottom: spacing.xl },
});
