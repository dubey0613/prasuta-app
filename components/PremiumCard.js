import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import colors from "../theme/colors";
import shadows from "../theme/shadows";
import { radii } from "../theme/spacing";

// PremiumCard: supports subtle decorative gradient shapes via `variant` prop
export default function PremiumCard({
  icon,
  title,
  subtitle,
  onPress,
  variant = 0,
}) {
  // choose gentle color blends per variant
  const bgA =
    variant === 1
      ? "rgba(212,87,122,0.08)"
      : variant === 2
        ? "rgba(242,166,184,0.10)"
        : "transparent";
  const bgB =
    variant === 2
      ? "rgba(249,197,209,0.12)"
      : variant === 1
        ? "rgba(255,240,242,0.08)"
        : "transparent";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
        shadows.card("high"),
      ]}
    >
      {/* decorative shapes */}
      {bgA !== "transparent" && (
        <View
          style={[styles.decorA, { backgroundColor: bgA }]}
          pointerEvents="none"
        />
      )}
      {bgB !== "transparent" && (
        <View
          style={[styles.decorB, { backgroundColor: bgB }]}
          pointerEvents="none"
        />
      )}

      <View style={styles.left}>
        <View style={styles.iconWrap}>
          <Text style={styles.icon}>{icon}</Text>
        </View>
        <View style={styles.textWrap}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: radii.medium,
    padding: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    marginBottom: 24,
    overflow: "hidden",
  },
  pressed: { opacity: 0.94 },
  decorA: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    right: -70,
    top: -40,
    transform: [{ rotate: "14deg" }],
  },
  decorB: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    left: -50,
    bottom: -60,
    transform: [{ rotate: "-8deg" }],
  },
  left: { flexDirection: "row", alignItems: "center", flex: 1 },
  iconWrap: {
    width: 68,
    height: 68,
    borderRadius: 20,
    backgroundColor: "rgba(212,87,122,0.06)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 18,
  },
  icon: { fontSize: 34 },
  textWrap: { flex: 1 },
  title: { color: colors.textPrimary, fontSize: 18, fontWeight: "800" },
  subtitle: { color: colors.textSecondary, marginTop: 8 },
});
