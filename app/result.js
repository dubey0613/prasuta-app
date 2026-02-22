import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSearchParams as _useSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { useLanguage } from '../context/LanguageContext';
import PrimaryButton from "../components/PrimaryButton";
import SecondaryButton from "../components/SecondaryButton";
import colors from "../theme/colors";
import spacing, { radii } from "../theme/spacing";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import typography from '../theme/typography';

export default function Result() {
  const router = useRouter();
  const [numeric, setNumeric] = useState(0);
  const insets = useSafeAreaInsets();
  const { t } = useLanguage ? useLanguage() : { t: (k)=>k };

  useEffect(() => {
    let mounted = true;
    async function loadScore() {
      let s;
      try {
        if (typeof _useSearchParams === "function") {
          const params = _useSearchParams();
          s = params?.score;
        }
      } catch (e) {
        s = undefined;
      }

      if (!s) {
        try {
          s = await AsyncStorage.getItem("lastScore");
        } catch (e) {
          s = undefined;
        }
      }

      const num = Number(s ?? 0);
      if (mounted) setNumeric(num);
    }
    loadScore();
    return () => {
      mounted = false;
    };
  }, []);

  const { category, accent, recommendation } = useMemo(() => {
    if (numeric >= 13) {
      return {
        category: "High Risk",
        accent: colors.danger,
        recommendation: "Please seek professional help as soon as possible.",
      };
    }
    if (numeric >= 10) {
      return {
        category: "Moderate Risk",
        accent: colors.warning,
        recommendation: "Consider reaching out to a clinician or counsellor.",
      };
    }
    return {
      category: "Low Risk",
      accent: colors.success,
      recommendation:
        "Your score is in the low range — keep monitoring and self-care.",
    };
  }, [numeric]);

  async function handleContact() {
    router.push("/referral");
  }

  async function handleRetake() {
    try {
      await AsyncStorage.removeItem("lastScore");
    } catch (e) {
      console.warn("Failed clearing lastScore", e);
    }
    router.replace("/screening");
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={[styles.container, { paddingTop: Math.max(insets.top, spacing.container) }]}>
        <View style={styles.center}>
          <Text style={[styles.title, { fontSize: typography.fontSizes.small }]}>{t ? t('scoreLabel') : 'Your Score'}</Text>
          <View style={[styles.scoreWrap, { borderColor: accent }]}>
            <Text style={[styles.score, { color: accent }]}>{numeric}</Text>
          </View>

          <Text style={[styles.category, { color: accent }]}>{category}</Text>
          <Text style={styles.recommendation}>{recommendation}</Text>
        </View>

        <View style={styles.actions}>
          <PrimaryButton label="Contact professional" onPress={handleContact} />
          <View style={{ height: spacing.sm }} />
          <SecondaryButton label="Retake test" onPress={handleRetake} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: {
    flex: 1,
    padding: spacing.container,
    justifyContent: "space-between",
  },
  center: { alignItems: "center", marginTop: spacing.xl },
  title: {
    color: colors.textSecondary,
    fontSize: 16,
    marginBottom: spacing.sm,
  },
  scoreWrap: {
    marginTop: spacing.md,
    borderWidth: 2,
    borderRadius: radii.medium,
    padding: 20,
    minWidth: 140,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.02)",
  },
  score: { fontSize: 48, fontWeight: "900" },
  category: { marginTop: spacing.md, fontSize: 18, fontWeight: "800" },
  recommendation: {
    marginTop: spacing.sm,
    color: colors.textSecondary,
    textAlign: "center",
    paddingHorizontal: spacing.sm,
  },
  actions: { paddingBottom: spacing.lg },
});
