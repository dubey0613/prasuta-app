import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import PremiumInput from "../components/PremiumInput";
import { useLanguage } from "../context/LanguageContext";
import en from "../data/en.json";
import kn from "../data/kn.json";
import te from "../data/te.json";
import colors from "../theme/colors";
import spacing, { radii } from "../theme/spacing";

export default function Onboarding() {
  const router = useRouter();
  const { setLanguage } = useLanguage();

  const [step, setStep] = useState(1); // 1: language, 2: name, 3: age
  const [language, setLang] = useState("en");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [loading, setLoading] = useState(false);

  const localResources = { en, kn, te };
  const lt = (key) => localResources[language]?.[key] ?? en[key] ?? key;

  const canContinueName = name.trim().length > 1;
  const canContinueAge = /^\d{1,3}$/.test(age) && Number(age) > 0;

  async function handleSaveAndContinue() {
    setLoading(true);
    try {
      await AsyncStorage.setItem("userLanguage", language);
      await AsyncStorage.setItem("userName", name.trim());
      await AsyncStorage.setItem("userAge", String(age));
      if (typeof setLanguage === "function") setLanguage(language);
      // navigate to home
      router.replace("/");
    } catch (e) {
      console.warn("Failed to save onboarding", e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.flex}
    >
      <View style={styles.root}>
        {/* Soft gradient via large colored shapes */}
        <View style={styles.bgCircle1} />
        <View style={styles.bgCircle2} />

        <View style={styles.content}>
          <Text style={styles.brand}>Prasuta</Text>
          <Text style={styles.heading}>{lt("welcome")}</Text>

          {step === 1 && (
            <View style={styles.section}>
              <Text style={styles.labelLarge}>{lt("chooseLanguage")}</Text>
              <View style={styles.langRow}>
                <Pressable
                  onPress={() => {
                    setLang("en");
                    setStep(2);
                  }}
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
                  onPress={() => {
                    setLang("kn");
                    setStep(2);
                  }}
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
                  onPress={() => {
                    setLang("te");
                    setStep(2);
                  }}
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
          )}

          {step === 2 && (
            <View style={styles.section}>
              <PremiumInput
                label={lt("fullName")}
                value={name}
                onChangeText={setName}
                keyboardType="default"
              />
              <View style={styles.spacerMd} />
              <View style={styles.rowActions}>
                <Pressable
                  onPress={() => setStep(1)}
                  style={styles.ghostAction}
                >
                  <Text style={styles.ghostText}>{lt("back")}</Text>
                </Pressable>
                <Pressable
                  onPress={() => setStep(3)}
                  style={[styles.cta, !canContinueName && styles.ctaDisabled]}
                  disabled={!canContinueName}
                >
                  <Text style={styles.ctaText}>{lt("continue")}</Text>
                </Pressable>
              </View>
            </View>
          )}

          {step === 3 && (
            <View style={styles.section}>
              <PremiumInput
                label={lt("age")}
                value={age}
                onChangeText={(v) => setAge(v.replace(/[^0-9]/g, ""))}
                keyboardType="numeric"
              />

              <View style={styles.spacerMd} />
              <View style={styles.rowActions}>
                <Pressable
                  onPress={() => setStep(2)}
                  style={styles.ghostAction}
                >
                  <Text style={styles.ghostText}>{lt("back")}</Text>
                </Pressable>
                <Pressable
                  onPress={handleSaveAndContinue}
                  style={[styles.cta, !canContinueAge && styles.ctaDisabled]}
                  disabled={loading || !canContinueAge}
                >
                  <Text style={styles.ctaText}>
                    {loading ? lt("saving") : lt("saveAndContinue")}
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  root: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
  },
  bgCircle1: {
    position: "absolute",
    width: 420,
    height: 420,
    borderRadius: 210,
    right: -140,
    top: -80,
    backgroundColor: "#F9C5D1",
    opacity: 0.3,
  },
  bgCircle2: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    left: -100,
    bottom: -120,
    backgroundColor: "#F2A6B8",
    opacity: 0.2,
  },
  content: {
    paddingHorizontal: spacing.container,
    paddingVertical: spacing.section,
  },
  brand: {
    color: colors.primary,
    fontSize: 14,
    letterSpacing: 1.6,
    fontWeight: "700",
    marginBottom: spacing.sm,
  },
  heading: {
    fontSize: 28,
    fontWeight: "900",
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  section: { marginBottom: spacing.section },
  labelLarge: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    fontWeight: "700",
  },
  langRow: { flexDirection: "row" },
  langPill: {
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: radii.large,
    backgroundColor: colors.card,
    marginRight: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  langPillActive: { backgroundColor: colors.primary },
  langText: { color: colors.textSecondary, fontSize: 16, fontWeight: "600" },
  langTextActive: { color: "#fff" },
  rowActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  ghostAction: { paddingVertical: 12, paddingHorizontal: 18 },
  ghostText: { color: colors.textSecondary, fontWeight: "600" },
  cta: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: radii.large,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaDisabled: { opacity: 0.5 },
  ctaText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  spacerMd: { height: spacing.md },
});
