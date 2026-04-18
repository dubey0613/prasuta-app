import { useRouter } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import PremiumCard from "../components/PremiumCard";
import { useLanguage } from "../context/LanguageContext";
import content from "../data/content";
import colors from "../theme/colors";
import spacing from "../theme/spacing";

export default function ContentList() {
  const router = useRouter();

  const insets = useSafeAreaInsets();
  const { t, language } = useLanguage();

  const icons = ["🥗", "🧘", "🛏️", "🩺", "📖"];

  return (
    <View
      style={[
        styles.container,
        { paddingTop: spacing.container + Math.max(insets.top, 12) },
      ]}
    >
      <Text style={styles.title}>{t("contentTitle")}</Text>
      <FlatList
        data={content}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => {
          const title = item[`title_${language}`] || item.title_en;
          const summary = item[`summary_${language}`] || item.summary_en;
          const idx = content.findIndex((c) => c.id === item.id);
          const icon = icons[idx % icons.length] || "📄";
          const variant = (idx % 3) + 1;
          return (
            <PremiumCard
              icon={icon}
              title={title}
              subtitle={summary}
              variant={variant}
              onPress={() => router.push(`/content/${item.id}`)}
            />
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.container,
    backgroundColor: colors.background,
    minHeight: "100%",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: spacing.lg,
    color: colors.textPrimary,
  },
});
