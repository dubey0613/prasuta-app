import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSearchParams as _useSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import PrimaryButton from "../components/PrimaryButton";
import SecondaryButton from "../components/SecondaryButton";
import { useLanguage } from "../context/LanguageContext";
import colors from "../theme/colors";
import spacing, { radii } from "../theme/spacing";
import typography from "../theme/typography";

export default function Result() {
  const router = useRouter();
  const [numeric, setNumeric] = useState(0);
  const [item10Score, setItem10Score] = useState(0);
  const insets = useSafeAreaInsets();
  const { t } = useLanguage ? useLanguage() : { t: (k) => k };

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

      let item10;
      try {
        item10 = await AsyncStorage.getItem("lastItem10Score");
      } catch (e) {
        item10 = undefined;
      }

      const num = Number(s ?? 0);
      if (mounted) {
        setNumeric(num);
        setItem10Score(Number(item10 ?? 0));
      }
    }
    loadScore();
    return () => {
      mounted = false;
    };
  }, []);

  const { category, accent, recommendation } = useMemo(() => {
    if (item10Score > 0) {
      return {
        category: t("highRisk"),
        accent: colors.danger,
        recommendation: t("urgentItem10Msg"),
      };
    }
    if (numeric >= 13) {
      return {
        category: t("highRisk"),
        accent: colors.danger,
        recommendation: t("highRiskMsg"),
      };
    }
    if (numeric >= 10) {
      return {
        category: t("moderateRisk"),
        accent: colors.warning,
        recommendation: t("moderateRiskMsg"),
      };
    }
    return {
      category: t("lowRisk"),
      accent: colors.success,
      recommendation: t("lowRiskMsg"),
    };
  }, [item10Score, numeric, t]);

  async function handleContact() {
    router.push("/referral");
  }

  async function handleRetake() {
    try {
      await AsyncStorage.multiRemove(["lastScore", "lastItem10Score"]);
    } catch (e) {
      console.warn("Failed clearing stored screening data", e);
    }
    router.replace("/screening");
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View
        style={[
          styles.container,
          { paddingTop: Math.max(insets.top, spacing.container) },
        ]}
      >
        <View style={styles.center}>
          <Text
            style={[styles.title, { fontSize: typography.fontSizes.small }]}
          >
            {t ? t("yourScore") : "Your Score"}
          </Text>
          <View style={[styles.scoreWrap, { borderColor: accent }]}>
            <Text style={[styles.score, { color: accent }]}>{numeric}</Text>
          </View>

          <Text style={[styles.category, { color: accent }]}>{category}</Text>
          <Text style={styles.recommendation}>{recommendation}</Text>
        </View>

        <View style={styles.actions}>
          <PrimaryButton
            label={t("contactProfessional")}
            onPress={handleContact}
          />
          <View style={{ height: spacing.sm }} />
          <SecondaryButton label={t("retakeTest")} onPress={handleRetake} />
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
    backgroundColor: "rgba(212,87,122,0.04)",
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
