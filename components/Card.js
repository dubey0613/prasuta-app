import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import colors, { card as cardColors } from "../theme/colors";
import shadows from "../theme/shadows";
import spacing, { radii } from "../theme/spacing";
import { IconSymbol } from "./ui/icon-symbol";

export default function Card({ title, summary, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.inner, shadows.card("high")]}>
        <View style={styles.headerRow}>
          <View style={styles.iconWrap}>
            <IconSymbol
              name="chevron.left.forwardslash.chevron.right"
              size={24}
              color={colors.primary}
            />
          </View>
          <Text style={styles.title}>{title}</Text>
        </View>
        {summary ? <Text style={styles.summary}>{summary}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.medium,
    overflow: "hidden",
    marginBottom: spacing.lg,
    width: "100%",
  },
  inner: {
    backgroundColor: cardColors.background,
    borderRadius: radii.medium,
    padding: spacing.card,
    borderWidth: 1,
    borderColor: cardColors.border,
  },
  pressed: { opacity: 0.95 },
  headerRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.04)",
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 18, fontWeight: "800", color: colors.textPrimary },
  summary: {
    marginTop: 12,
    color: colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },
});
