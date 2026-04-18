import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import colors from "../theme/colors";
import shadows from "../theme/shadows";
import { radii } from "../theme/spacing";

export default function PrimaryButton({
  label,
  onPress,
  variant = "primary",
  style,
}) {
  const variantStyle = variant === "primary" ? styles.primary : styles.ghost;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variantStyle,
        pressed && styles.pressed,
        { transform: pressed ? [{ scale: 0.995 }] : [{ scale: 1 }] },
        shadows.card("medium"),
        style,
      ]}
    >
      <Text style={[styles.label, variant === "ghost" && styles.ghostLabel]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 18,
    paddingHorizontal: 22,
    borderRadius: radii.medium,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "stretch",
    minWidth: 160,
  },
  primary: {
    backgroundColor: colors.primary,
  },
  ghost: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: { opacity: 0.94 },
  label: { fontWeight: "800", fontSize: 16, color: "#fff" },
  ghostLabel: { color: colors.textPrimary },
});
