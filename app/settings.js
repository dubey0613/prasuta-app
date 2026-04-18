import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Logo from "../components/Logo";
import { useLanguage } from "../context/LanguageContext";
import { useLocation } from "../context/LocationContext";
import { STATE_LABELS } from "../data/helplines";
import colors from "../theme/colors";
import spacing, { radii } from "../theme/spacing";
import typography from "../theme/typography";

export default function Settings() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { language, setLanguage, t } = useLanguage();
  const { stateCode, setStateCode, detecting } = useLocation();
  const [showStatePicker, setShowStatePicker] = useState(false);
  const [userName, setUserName] = useState("");
  const [userAge, setUserAge] = useState("");

  useEffect(() => {
    async function load() {
      const name = await AsyncStorage.getItem("userName");
      const age = await AsyncStorage.getItem("userAge");
      if (name) setUserName(name);
      if (age) setUserAge(age);
    }
    load();
  }, []);

  async function handleLanguageChange(lang) {
    setLanguage(lang);
    await AsyncStorage.setItem("userLanguage", lang);
  }

  function handleLogout() {
    Alert.alert(t("logoutTitle"), t("logoutConfirm"), [
      { text: t("cancel"), style: "cancel" },
      {
        text: t("logoutTitle"),
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.multiRemove([
            "userName",
            "userAge",
            "userLanguage",
            "lastScore",
          ]);
          router.replace("/onboarding");
        },
      },
    ]);
  }

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { paddingTop: spacing.container + Math.max(insets.top, 12) },
      ]}
    >
      {/* Back button */}
      <Pressable onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>← {t("back")}</Text>
      </Pressable>

      {/* Profile section */}
      <View style={styles.profileSection}>
        <Logo size={72} />
        <Text style={styles.profileName}>{userName || t("user")}</Text>
        {userAge ? (
          <Text style={styles.profileAge}>
            {t("ageLabel")} {userAge}
          </Text>
        ) : null}
      </View>

      {/* Language section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🌐 {t("language")}</Text>
        <Text style={styles.sectionSubtitle}>
          {t("choosePreferredLanguage")}
        </Text>
        <View style={styles.langRow}>
          <Pressable
            onPress={() => handleLanguageChange("en")}
            style={[
              styles.langPill,
              language === "en" && styles.langPillActive,
            ]}
          >
            <Text
              style={[
                styles.langText,
                language === "en" && styles.langTextActive,
              ]}
            >
              English
            </Text>
          </Pressable>
          <Pressable
            onPress={() => handleLanguageChange("kn")}
            style={[
              styles.langPill,
              language === "kn" && styles.langPillActive,
            ]}
          >
            <Text
              style={[
                styles.langText,
                language === "kn" && styles.langTextActive,
              ]}
            >
              ಕನ್ನಡ
            </Text>
          </Pressable>
          <Pressable
            onPress={() => handleLanguageChange("te")}
            style={[
              styles.langPill,
              language === "te" && styles.langPillActive,
            ]}
          >
            <Text
              style={[
                styles.langText,
                language === "te" && styles.langTextActive,
              ]}
            >
              తెలుగు
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Region section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📍 {t("region")}</Text>
        <Text style={styles.sectionSubtitle}>{t("chooseRegion")}</Text>

        {detecting ? (
          <Text style={styles.detectingText}>{t("detectingLocation")}</Text>
        ) : (
          <Pressable
            onPress={() => setShowStatePicker(!showStatePicker)}
            style={styles.stateBtn}
          >
            <Text style={styles.stateBtnText}>
              {stateCode ? STATE_LABELS[stateCode] || stateCode : t("notSet")}
            </Text>
            <Text style={styles.stateBtnHint}>{t("tapToChange")}</Text>
          </Pressable>
        )}

        {showStatePicker && (
          <View style={styles.stateGrid}>
            {Object.entries(STATE_LABELS).map(([code, name]) => (
              <Pressable
                key={code}
                onPress={() => {
                  setStateCode(code);
                  setShowStatePicker(false);
                }}
                style={[
                  styles.statePill,
                  stateCode === code && styles.statePillActive,
                ]}
              >
                <Text
                  style={[
                    styles.statePillText,
                    stateCode === code && styles.statePillTextActive,
                  ]}
                >
                  {name}
                </Text>
              </Pressable>
            ))}
          </View>
        )}
      </View>

      {/* About section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ℹ️ {t("about")}</Text>
        <View style={styles.aboutCard}>
          <Text style={styles.aboutText}>{t("aboutDescription")}</Text>
          <Text style={styles.versionText}>{t("version")}</Text>
        </View>
      </View>

      {/* Logout */}
      <View style={styles.section}>
        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [
            styles.logoutBtn,
            pressed && styles.logoutPressed,
          ]}
        >
          <Text style={styles.logoutText}>{t("logoutReset")}</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.container,
    backgroundColor: colors.background,
    minHeight: "100%",
    paddingBottom: spacing.xl,
  },
  backBtn: {
    paddingVertical: 8,
    marginBottom: spacing.sm,
  },
  backText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "700",
  },
  profileSection: {
    alignItems: "center",
    paddingVertical: spacing.lg,
    backgroundColor: colors.card,
    borderRadius: radii.large,
    marginBottom: spacing.md,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  profileName: {
    fontSize: typography.fontSizes.h2,
    fontWeight: "900",
    color: colors.textPrimary,
    marginTop: 16,
  },
  profileAge: {
    fontSize: typography.fontSizes.body,
    color: colors.textSecondary,
    marginTop: 4,
  },
  section: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.fontSizes.h3,
    fontWeight: "800",
    color: colors.textPrimary,
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: typography.fontSizes.small,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  langRow: {
    flexDirection: "row",
    gap: 12,
  },
  langPill: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 22,
    borderRadius: radii.medium,
    backgroundColor: colors.card,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  langPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primaryDark,
  },
  langText: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: "700",
  },
  langTextActive: {
    color: "#fff",
  },
  aboutCard: {
    backgroundColor: colors.card,
    borderRadius: radii.medium,
    padding: spacing.card,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  aboutText: {
    color: colors.textSecondary,
    fontSize: typography.fontSizes.body,
    lineHeight: typography.lineHeights.body,
  },
  versionText: {
    color: colors.textSecondary,
    fontSize: typography.fontSizes.caption,
    marginTop: 12,
    opacity: 0.7,
  },
  logoutBtn: {
    backgroundColor: colors.card,
    borderRadius: radii.medium,
    paddingVertical: 18,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: colors.danger,
  },
  logoutPressed: {
    opacity: 0.85,
  },
  logoutText: {
    color: colors.danger,
    fontSize: 16,
    fontWeight: "800",
  },
  detectingText: {
    color: colors.textSecondary,
    fontSize: typography.fontSizes.body,
    fontStyle: "italic",
  },
  stateBtn: {
    backgroundColor: colors.card,
    borderRadius: radii.medium,
    padding: spacing.card,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  stateBtnText: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: "700",
  },
  stateBtnHint: {
    color: colors.textSecondary,
    fontSize: typography.fontSizes.caption,
  },
  stateGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },
  statePill: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: radii.medium,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  statePillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primaryDark,
  },
  statePillText: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: "600",
  },
  statePillTextActive: {
    color: "#fff",
  },
});
