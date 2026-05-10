import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import PrimaryButton from "../components/PrimaryButton";
import { useLanguage } from "../context/LanguageContext";
import questions from "../data/questions";
import colors from "../theme/colors";
import shadows from "../theme/shadows";
import spacing, { radii } from "../theme/spacing";
import typography from "../theme/typography";

export default function Screening() {
  const router = useRouter();
  const { language, t } = useLanguage();
  const insets = useSafeAreaInsets();

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]); // array of selected option scores

  const totalQuestions = questions.length;
  const current = questions[index];

  useEffect(() => {
    // reset selection when question changes
    setSelected(null);
  }, [index]);

  function handleSelectOption(idx) {
    setSelected(idx);
  }

  async function handleNext() {
    if (selected == null) return;
    const opt = current.options[selected];
    const nextAnswers = [...answers, opt.score];
    setAnswers(nextAnswers);

    if (index + 1 < totalQuestions) {
      setIndex(index + 1);
      return;
    }

    // finished: calculate total score, store, navigate
    const total = nextAnswers.reduce((s, v) => s + v, 0);
    const item10Score = nextAnswers[9] ?? 0;
    try {
      await AsyncStorage.setItem("lastScore", String(total));
      await AsyncStorage.setItem("lastItem10Score", String(item10Score));
    } catch (e) {
      console.warn("Failed to save score", e);
    }
    // navigate to result with score param
    router.replace({ pathname: "/result", params: { score: String(total) } });
  }

  const progress = useMemo(
    () => ((index + 1) / totalQuestions) * 100,
    [index, totalQuestions],
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View
        style={[
          styles.container,
          { paddingTop: spacing.container + Math.max(insets.top, 12) },
        ]}
      >
        <View style={styles.header}>
          <Text style={styles.progressLabel}>
            {t("questionOf")
              .replace("{current}", index + 1)
              .replace("{total}", totalQuestions)}
          </Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {index === 0 ? (
            <View style={styles.introCard}>
              <Text style={styles.introText}>{t("screeningIntro")}</Text>
            </View>
          ) : null}

          <View style={styles.questionWrap}>
            <Text
              style={[
                styles.questionText,
                {
                  fontSize: typography.fontSizes.h2,
                  lineHeight: typography.lineHeights.h2,
                },
              ]}
            >
              {current[`question_${language}`] || current.question_en}
            </Text>
          </View>

          <View style={styles.optionsList}>
            {current.options.map((item, optIdx) => (
              <OptionCard
                key={optIdx}
                label={item[`label_${language}`] || item.label_en}
                selected={selected === optIdx}
                onPress={() => handleSelectOption(optIdx)}
              />
            ))}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <PrimaryButton
            label={index + 1 === totalQuestions ? t("finish") : t("next")}
            onPress={handleNext}
            style={styles.nextBtn}
            disabled={selected == null}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

function OptionCard({ label, selected, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.option,
        selected && styles.optionSelected,
        pressed && styles.optionPressed,
        shadows.card("low"),
      ]}
    >
      <Text
        style={[styles.optionLabel, selected && styles.optionLabelSelected]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: {
    flex: 1,
    paddingHorizontal: spacing.container,
    backgroundColor: colors.background,
    justifyContent: "space-between",
  },
  header: { marginTop: spacing.xl, marginBottom: spacing.sm },
  progressLabel: {
    color: colors.textSecondary,
    fontSize: typography.fontSizes.small,
    marginBottom: 8,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: "rgba(212,87,122,0.06)",
    borderRadius: 6,
    overflow: "hidden",
  },
  progressBarFill: {
    height: 6,
    backgroundColor: colors.primary,
    borderRadius: 6,
  },
  introCard: {
    backgroundColor: colors.card,
    borderRadius: radii.medium,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  introText: {
    color: colors.textSecondary,
    fontSize: typography.fontSizes.small,
    lineHeight: 20,
  },
  questionWrap: { marginTop: spacing.md, marginBottom: spacing.md },
  questionText: { color: colors.textPrimary, fontWeight: "800" },
  optionsList: { paddingTop: spacing.sm, paddingBottom: spacing.xl },
  scrollContent: { paddingBottom: spacing.xl + 140 },
  option: {
    backgroundColor: colors.card,
    borderRadius: radii.medium,
    paddingVertical: 18,
    paddingHorizontal: 20,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: "transparent",
  },
  optionSelected: {
    backgroundColor: "rgba(212,87,122,0.10)",
    borderColor: colors.primary,
  },
  optionPressed: { opacity: 0.94 },
  optionLabel: {
    color: colors.textPrimary,
    fontSize: typography.fontSizes.body,
    fontWeight: "700",
  },
  optionLabelSelected: { color: colors.textPrimary },
  footer: {
    paddingVertical: spacing.md,
    backgroundColor: "transparent",
    position: "absolute",
    left: spacing.container,
    right: spacing.container,
    bottom: Platform.OS === "android" ? 24 : 32,
  },
  nextBtn: { width: "100%" },
});
