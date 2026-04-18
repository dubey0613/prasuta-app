import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import PrimaryButton from "../../components/PrimaryButton";
import { useLanguage } from "../../context/LanguageContext";
import content from "../../data/content";
import colors from "../../theme/colors";
import spacing, { radii } from "../../theme/spacing";

export default function ContentItem() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const item = content.find((c) => String(c.id) === String(id));

  const insets = useSafeAreaInsets();
  const { t, language } = useLanguage();

  if (!item) {
    return (
      <View style={styles.center}>
        <Text>{t("contentNotFound")}</Text>
      </View>
    );
  }

  const title = item[`title_${language}`] || item.title_en;
  const summary = item[`summary_${language}`] || item.summary_en;
  const blocks = item[`body_${language}`] || item.body_en || [];

  // estimate read time: 200 words per minute
  const plainText = Array.isArray(blocks)
    ? blocks
        .map((b) => (b.type === "bullet" ? b.items.join(" ") : b.text))
        .join(" ")
    : String(blocks);
  const words = plainText.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { paddingTop: spacing.container + insets.top },
      ]}
    >
      {item.image ? (
        <Image source={{ uri: item.image }} style={styles.image} />
      ) : null}

      <Text style={styles.kicker}>{t("browseContent")}</Text>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>
        {summary} · {minutes} {t("minReadLabel")}
      </Text>

      <View style={styles.divider} />

      <View style={styles.article}>
        {Array.isArray(blocks) &&
          blocks.map((block, idx) => {
            if (block.type === "paragraph") {
              return (
                <Text key={idx} style={styles.paragraph}>
                  {block.text}
                </Text>
              );
            }

            if (block.type === "heading") {
              return (
                <Text key={idx} style={styles.blockHeading}>
                  {block.text}
                </Text>
              );
            }

            if (block.type === "quote") {
              return (
                <View key={idx} style={styles.quote}>
                  <Text style={styles.quoteText}>{block.text}</Text>
                </View>
              );
            }

            if (block.type === "bullet") {
              return (
                <View key={idx} style={styles.bulletGroup}>
                  {Array.isArray(block.items) &&
                    block.items.map((it, i) => (
                      <Text key={i} style={styles.bulletItem}>
                        • {it}
                      </Text>
                    ))}
                </View>
              );
            }

            // fallback: render text
            return (
              <Text key={idx} style={styles.paragraph}>
                {block.text || String(block)}
              </Text>
            );
          })}
      </View>

      <View style={styles.actions}>
        <PrimaryButton label={t("back")} onPress={() => router.back()} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    backgroundColor: colors.background,
    minHeight: "100%",
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  image: {
    width: "100%",
    height: 220,
    borderRadius: radii.large,
    marginBottom: spacing.md,
    backgroundColor: "rgba(255,255,255,0.03)",
  },
  kicker: {
    color: colors.secondary,
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  title: {
    fontSize: 34,
    fontWeight: "900",
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.04)",
    marginVertical: spacing.md,
  },
  article: { paddingBottom: spacing.xl },
  paragraph: {
    fontSize: 18,
    lineHeight: 30,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  blockHeading: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.textPrimary,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  quote: {
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    paddingLeft: 12,
    marginVertical: spacing.sm,
  },
  quoteText: {
    fontStyle: "italic",
    color: colors.textSecondary,
    fontSize: 18,
    lineHeight: 28,
  },
  bulletGroup: { marginBottom: spacing.md, paddingLeft: 6 },
  bulletItem: {
    fontSize: 18,
    lineHeight: 30,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  actions: { marginTop: spacing.lg, paddingBottom: spacing.xl },
});
